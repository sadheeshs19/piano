// Tracing notepad: a sheet of ruled paper with a faded word to write over.
// Works with finger or stylus; when a stylus is used, touches from the palm are ignored.
(function(){
  function Pad(canvas, opts){
    this.c = canvas; this.ctx = canvas.getContext("2d");
    this.opts = Object.assign({ink:"#1f3a93", width:4.5}, opts||{});
    this.strokes = []; this.cur = null; this.text = ""; this.showGuide = true; this.penSeen = false; this.overlay = false;
    this.font = '"Kalam", "Comic Sans MS", cursive';
    var self = this;
    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", function(e){
      if (e.pointerType === "pen") self.penSeen = true;
      if (self.penSeen && e.pointerType === "touch") return;
      if (self.cur) return;
      canvas.setPointerCapture(e.pointerId);
      self.cur = {id:e.pointerId, w:self.opts.width, pts:[self.pt(e)]};
      self.strokes.push(self.cur); self.draw(); e.preventDefault();
    });
    canvas.addEventListener("pointermove", function(e){
      if (!self.cur || e.pointerId !== self.cur.id) return;
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (var i=0;i<evs.length;i++) self.cur.pts.push(self.pt(evs[i]));
      self.draw(); e.preventDefault();
    });
    function end(e){ if (self.cur && e.pointerId === self.cur.id){ self.cur = null; self.draw(); if (self.onstroke) self.onstroke(); } }
    canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    this.ro = new ResizeObserver(function(){ self.resize(); }); this.ro.observe(canvas);
    if (document.fonts && document.fonts.load) document.fonts.load('60px "Kalam"').then(function(){ self.draw(); });
    this.resize();
  }
  Pad.prototype.pt = function(e){ var r = this.c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, e.pressure || .5]; };
  Pad.prototype.resize = function(){
    var r = this.c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    if (!r.width) return;
    this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
    this.w = r.width; this.h = r.height; this.ctx.setTransform(d,0,0,d,0,0); this.draw();
  };
  Pad.prototype.setText = function(t){ this.text = t || ""; this.strokes = []; this.cur = null; this.overlay = false; this.draw(); };
  Pad.prototype.clear = function(){ this.strokes = []; this.cur = null; this.overlay = false; this.draw(); };
  Pad.prototype.undo = function(){ this.strokes.pop(); this.draw(); };
  Pad.prototype.setGuide = function(on){ this.showGuide = on; this.overlay = false; this.draw(); };
  Pad.prototype.reveal = function(){ this.overlay = true; this.draw(); };
  Pad.prototype.hasInk = function(){ return this.strokes.length > 0; };
  Pad.prototype.layout = function(){
    // find a font size and line breaks so the text fits the sheet
    var ctx = this.ctx, w = this.w - 70, h = this.h, words = this.text.split(" "), size = Math.min(130, h * 0.42), lines;
    for (; size >= 28; size -= 4){
      ctx.font = size + "px " + this.font;
      lines = []; var line = "";
      for (var i=0;i<words.length;i++){
        var tryL = line ? line + " " + words[i] : words[i];
        if (ctx.measureText(tryL).width <= w || !line) line = tryL; else { lines.push(line); line = words[i]; }
      }
      lines.push(line);
      var widest = Math.max.apply(null, lines.map(function(l){ return ctx.measureText(l).width; }));
      if (widest <= w && lines.length * size * 1.35 <= h * 0.9) break;
    }
    return {size:size, lines:lines};
  };
  Pad.prototype.draw = function(){
    var ctx = this.ctx, w = this.w, h = this.h; if (!w) return;
    var dark = document.documentElement.dataset.dark === "1";
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = dark ? "#23221f" : "#fffdf6"; ctx.fillRect(0,0,w,h);
    var L = this.text ? this.layout() : {size:Math.min(110, h*.4), lines:[]};
    var gap = L.size * 1.35, n = Math.max(1, L.lines.length);
    var top = (h - gap * n) / 2;
    // ruled lines: each writing line has a baseline and a faint midline
    ctx.lineWidth = 1;
    var y0 = top % gap; if (y0 < 0) y0 += gap;
    for (var y = y0; y < h; y += gap){ ctx.strokeStyle = dark ? "rgba(140,170,255,.18)" : "rgba(60,110,220,.20)"; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = dark ? "rgba(255,120,120,.25)" : "rgba(220,70,70,.35)"; ctx.beginPath(); ctx.moveTo(44,0); ctx.lineTo(44,h); ctx.stroke();
    var showText = this.text && (this.showGuide || this.overlay);
    if (showText){
      ctx.font = L.size + "px " + this.font; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
      ctx.fillStyle = this.overlay ? (dark ? "rgba(255,190,110,.55)" : "rgba(214,110,20,.45)") : (dark ? "rgba(255,255,255,.17)" : "rgba(30,30,30,.15)");
      for (var i=0;i<L.lines.length;i++) ctx.fillText(L.lines[i], 58, top + gap * (i + 1) - gap * 0.22);
    }
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = dark ? "#9db8ff" : this.opts.ink;
    for (var s=0;s<this.strokes.length;s++){
      var p = this.strokes[s].pts, base = this.strokes[s].w;
      if (p.length === 1){ ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(p[0][0]*w, p[0][1]*h, base/2, 0, 7); ctx.fill(); continue; }
      ctx.lineWidth = base; ctx.beginPath(); ctx.moveTo(p[0][0]*w, p[0][1]*h);
      for (var k=1;k<p.length-1;k++){ var mx = (p[k][0]+p[k+1][0])/2*w, my = (p[k][1]+p[k+1][1])/2*h; ctx.quadraticCurveTo(p[k][0]*w, p[k][1]*h, mx, my); }
      var last = p[p.length-1]; ctx.lineTo(last[0]*w, last[1]*h); ctx.stroke();
    }
  };
  window.Pad = Pad;
})();
