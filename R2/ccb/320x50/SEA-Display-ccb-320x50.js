(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.LOGOai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// LOGO_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4EBF27").s().p("AjmCqIAshVQBJBOB8AAQB9AAAAg6QAAgdgfgMQgegMhLgIQgwgEglgJQglgIgigQQgigPgSgbQgSgbAAglQAAhKA8goQA9gpBhAAQCDAABPBBIgrBVQg/g5hogBQgUAAgXACQgQADgYAFQgSAHgMALQgLALABAQQAAAbAeAJQAfAJBGAHIAHAAQAzAFAoAKQAkAIAhASQAgAPAPAbQARAdgBAmQAABHg5AtQg6ArhrABQiQAAhehVg");
	this.shape.setTransform(23.05,25.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("AjaDwIAAneIGvAAIAABbIlOAAIAABjIEmAAIAABbIkmAAIAABpIFUAAIAABcg");
	this.shape_1.setTransform(74.825,25.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("ABgBnIhgjGIhgDGQhXAYhDBCIDCmBIBwAAIDDGBQhChBhZgZg");
	this.shape_2.setTransform(130.075,20.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("AC8BZQgigpgxgXQgxgZg4AAQg3AAgxAZQgxAXgiApIhuAAQAshRBOgvQBRgxBeAAQBfAABRAxQBOAvAsBRg");
	this.shape_3.setTransform(130.05,40.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AARAzQgOAAgHgIQgIgIAAgNIAAgrIgPAAIAAgCIAbgbIABAAIAAARIAaAAIAAAMIgaAAIAAAqQAAAJAEAEQAFAFAIAAIAKAAIAAAMg");
	this.shape_4.setTransform(218.925,44.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgWAqIAAhTIAJAAIADAMQAIgNASABIAHAAIAAAMIgJAAQgMAAgEAHQgHAGAAANIAAAtg");
	this.shape_5.setTransform(213.525,45.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgfAfQgNgMAAgTQAAgMAGgKQAFgJALgHQAKgFAMAAQANAAAKAFQALAHAFAJQAGAKAAAMQAAAMgGAKQgFALgLAGQgJAFgOAAQgSAAgNgNgAgVgWQgJAKAAAMQAAAOAJAIQAIAKANgBQAOABAIgKQAJgIAAgOQAAgMgJgKQgIgIgOgBQgNABgIAIg");
	this.shape_6.setTransform(204.725,45.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgrA6IAAhyIAJAAIADANQAGgGAIgEQAIgEAKAAQAMAAAKAFQALAHAFAJQAFAKAAANQAAASgMAMQgMANgTAAQgIAAgJgDQgHgEgHgGIAAApgAgVgkQgJAJAAAOQAAANAJAIQAJAJAMAAQANAAAJgJQAJgIAAgNQAAgNgJgKQgJgJgNAAQgMAAgJAJg");
	this.shape_7.setTransform(194.475,46.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgWAqIAAhTIAKAAIACAMQAIgNASABIAHAAIAAAMIgIAAQgMAAgFAHQgHAHAAAMIAAAtg");
	this.shape_8.setTransform(186.35,45.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgFA5IAAhUIAMAAIAABUgAgGgpIAAgPIANAAIAAAPg");
	this.shape_9.setTransform(180.675,43.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAlA3IgLgbIgzAAIgLAbIgPAAIAthtIAMAAIAuBtgAgUAQIApAAIgVgzg");
	this.shape_10.setTransform(173.225,43.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgGA6IAAhzIANAAIAABzg");
	this.shape_11.setTransform(259.275,25.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgWAmQgKgFgGgKQgGgLAAgMQAAgRANgOQANgMASAAQAJAAAJAEQAJAEAGAHIABgNIALAAIAABTIgLAAIgCgNQgGAIgIADQgJAEgJAAQgMAAgKgGgAgVgVQgJAJAAAMQAAANAJAJQAJAJAMAAQANAAAJgJQAJgJAAgNQAAgMgJgJQgJgJgNAAQgMAAgJAJg");
	this.shape_12.setTransform(251.475,26.725);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAYArIAAguQAAgNgGgHQgFgHgLAAQgKAAgIAIQgHAIAAAMIAAAtIgNAAIAAhTIAJAAIADANQAEgHAIgEQAJgEAIAAQAOAAAKAKQAJAKAAAQIAAAxg");
	this.shape_13.setTransform(241.4,26.625);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgfAgQgNgNAAgTQAAgLAGgLQAGgLAKgEQALgGALAAQAMAAALAGQAKAFAGAKQAGALAAALQAAAMgGALQgGAKgKAFQgLAGgMAAQgRAAgOgMgAgWgVQgIAIAAANQAAAOAIAIQAJAJANAAQAOAAAIgJQAJgIAAgOQAAgNgJgIQgIgJgOAAQgNAAgJAJg");
	this.shape_14.setTransform(231.15,26.725);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgFA5IAAhTIALAAIAABTgAgGgpIAAgPIANAAIAAAPg");
	this.shape_15.setTransform(224,25.225);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAQAzQgNAAgHgIQgIgHAAgOIAAgqIgOAAIAAgDIAZgbIACAAIAAASIAaAAIAAAMIgaAAIAAApQgBAJAFAEQAEAFAKAAIAJAAIAAAMg");
	this.shape_16.setTransform(218.8,25.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgXAmQgIgFgHgKQgFgKAAgNQAAgSAMgNQANgMASAAQAJAAAJAEQAJAEAFAHIACgNIALAAIAABTIgLAAIgCgNQgGAIgIADQgKAEgIAAQgMAAgLgGgAgVgVQgJAJAAAMQAAANAJAJQAJAJAMAAQAOAAAIgJQAJgJAAgNQAAgMgJgJQgIgJgOAAQgMAAgJAJg");
	this.shape_17.setTransform(210,26.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAYArIAAguQAAgMgFgIQgGgHgLAAQgKAAgIAIQgHAJAAALIAAAtIgOAAIAAhTIAKAAIADANQAGgIAGgDQAJgEAIAAQAOAAAKAKQAIAKABAQIAAAxg");
	this.shape_18.setTransform(199.9,26.625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgWArIAAhUIAJAAIADANQAJgOARAAIAHAAIAAANIgJAAQgLAAgFAHQgHAHAAANIAAAtg");
	this.shape_19.setTransform(192.425,26.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgUAmQgKgEgHgLQgFgLAAgMQAAgLAFgLQAHgLAKgEQAKgGAKAAQANAAAKAGQAJAGAFAKQAGALAAAKIAAAFIhHAAQABAMAIAHQAIAHALAAQAIAAAIgEQAHgDADgHIAPAAQgGANgKAHQgLAHgOAAQgKAAgKgGgAgSgYQgIAGgCAMIA6AAQgDgLgIgHQgIgHgLAAQgKAAgIAHg");
	this.shape_20.setTransform(183.85,26.725);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AARAzQgOAAgHgIQgIgHAAgOIAAgqIgOAAIAAgDIAagbIABAAIAAASIAaAAIAAAMIgaAAIAAApQAAAJAEAEQAFAFAJAAIAJAAIAAAMg");
	this.shape_21.setTransform(175.8,25.825);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AAZArIAAguQAAgNgHgHQgFgHgMAAQgJAAgIAIQgHAJAAALIAAAtIgNAAIAAhTIAJAAIADANQAFgIAIgDQAHgEAJAAQAPAAAJAKQAIALAAAPIAAAxg");
	this.shape_22.setTransform(167.9,26.625);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgGA3IAAhtIANAAIAABtg");
	this.shape_23.setTransform(160.65,25.475);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgXAmQgJgFgGgKQgGgKABgNQAAgTAMgLQAMgNATAAQAJAAAJAEQAJAEAFAHIACgOIALAAIAABVIgMAAIgBgOQgHAIgHADQgIAEgKAAQgLAAgMgGgAgVgVQgJAIAAANQAAAOAJAJQAIAIANAAQAOAAAIgIQAJgJAAgOQAAgNgJgIQgIgJgOAAQgNAAgIAJg");
	this.shape_24.setTransform(270.1,8.25);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AAwArIAAgxQAAgMgFgGQgFgGgJAAQgJAAgHAIQgHAHAAAMIAAAuIgLAAIAAgxQAAgMgGgGQgEgGgKAAQgJAAgHAIQgGAIgBALIAAAuIgMAAIAAhUIAJAAIACAMQAGgHAGgDQAHgDAIAAQAKAAAGAEQAGAEADAIQAGgIAGgEQAHgEAKAAQAOAAAHAJQAJAJAAAOIAAA1g");
	this.shape_25.setTransform(257.6,8.175);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgfAgQgNgNAAgTQAAgMAGgJQAFgKALgGQAKgGAMAAQAOAAAJAGQALAGAFAKQAGAJAAAMQAAANgGAKQgFAJgLAGQgKAGgNAAQgSAAgNgMgAgVgVQgJAIAAANQAAAOAJAJQAIAIANAAQAOAAAJgIQAIgKAAgNQAAgMgIgJQgJgJgOAAQgMAAgJAJg");
	this.shape_26.setTransform(244.925,8.25);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgUAmQgLgGgEgJQgHgLABgMQgBgMAHgJQAEgKALgGQAJgGANAAQAPAAALAIQAKAIAEAOIgMAAQgEgHgHgGQgHgEgKAAQgMAAgJAJQgJAIAAANQAAANAJAJQAJAJAMAAQAKAAAGgFQAHgDAFgKIAMAAQgDAPgLAHQgLAJgPAAQgLAAgLgGg");
	this.shape_27.setTransform(235,8.25);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgWAmQgLgGgFgJQgGgLAAgMQAAgSANgMQAMgNATAAQAKAAAIAEQAJAEAGAHIABgOIALAAIAABVIgLAAIgCgOQgGAIgIADQgIAEgKAAQgLAAgLgGgAgVgVQgJAJAAAMQAAANAJAKQAJAIAMAAQAOAAAIgIQAJgJAAgOQAAgNgJgIQgJgJgNAAQgMAAgJAJg");
	this.shape_28.setTransform(224.275,8.25);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgGA3IAAhgIghAAIAAgNIBPAAIAAANIghAAIAABgg");
	this.shape_29.setTransform(215.925,7);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgYAGIAAgLIAxAAIAAALg");
	this.shape_30.setTransform(209.175,8.1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgVAmQgJgFgGgKQgGgKAAgNQAAgMAGgJQAFgLAKgFQAJgGAMAAQANAAAKAGQAKAFAFALQAFAJAAAMIAAAFIhHAAQABAMAIAHQAJAHAKAAQAKAAAGgEQAGgEAFgGIAOAAQgHANgJAHQgLAHgOAAQgLAAgKgGgAgSgYQgIAHgCAKIA6AAQgCgKgJgHQgHgHgMABQgKgBgIAHg");
	this.shape_31.setTransform(200.675,8.25);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgGA5IAAhxIANAAIAABxg");
	this.shape_32.setTransform(193.725,6.725);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AARA0QgOAAgHgJQgIgIAAgNIAAgqIgPAAIAAgDIAagcIACAAIAAASIAaAAIAAANIgaAAIAAApQAAAJAEAFQAFAEAIAAIAKAAIAAANg");
	this.shape_33.setTransform(188.525,7.35);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AARA0QgOAAgHgJQgIgIAAgNIAAgqIgPAAIAAgDIAbgcIABAAIAAASIAaAAIAAANIgaAAIAAApQAAAJAEAFQAFAEAIAAIAKAAIAAANg");
	this.shape_34.setTransform(182.325,7.35);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgWAmQgKgGgGgJQgGgLAAgMQAAgTANgLQAMgNATAAQAKAAAIAEQAIAEAGAHIACgOIALAAIAABVIgLAAIgCgOQgGAHgIAEQgIAEgKAAQgMAAgKgGgAgVgVQgJAIAAANQAAAOAJAJQAJAIAMAAQAOAAAIgIQAJgJAAgOQAAgNgJgIQgJgJgNAAQgMAAgJAJg");
	this.shape_35.setTransform(173.525,8.25);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgVAmQgKgFgFgKQgGgKAAgNQAAgMAGgJQAFgLAKgFQAKgGAMAAQAMAAAJAGQAKAFAGALQAFAKAAALIgBAFIhHAAQACALAIAIQAJAHALAAQAIAAAHgEQAHgEAEgGIANAAQgFAMgLAIQgKAHgNAAQgLAAgLgGgAgSgYQgJAHgBAKIA6AAQgDgKgHgHQgJgHgKABQgMgBgHAHg");
	this.shape_36.setTransform(163.45,8.25);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgbAvQgMgKAAgQIAOAAQAAAKAIAGQAIAGAKAAQALAAAGgFQAHgFAAgJIAAgEIgBgDIgFgFIgHgEIgNgDIgUgFQgNgHgCgMIAAgGQAAgOAKgIQAKgIAQAAQARAAAKAJQAJAIAAAPIgNAAQAAgJgHgFQgGgFgKAAQgJAAgHAFQgHAEAAAIIABAEIACAEIADADIAEACIAQAFQAPAEAFADQANAFADAMIABAHQAAAJgGAIQgFAIgIAEQgJADgLAAQgRAAgLgJg");
	this.shape_37.setTransform(153.825,6.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,274.6,52.5);


(lib.HEADai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// HEAD_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4EBF27").s().p("AAtBsIgthnIgqBnIg7AAIhGjWIBPAAIAeByIA0hyIAUAAIA2B0IAfh0IBNAAIhEDWg");
	this.shape.setTransform(577.75,19.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("Ag9BkQgbgPgPgbQgQgaAAggQAAghAQgZQAPgaAbgPQAbgPAiAAQAjAAAbAPQAcAPAPAaQAPAZAAAgIgCASIimAAQACAIADAGQAGAOALAGQALAHAPAAQAPAAALgGQAMgFAGgLIBHAAQgMAkgfAWQgeAVgqAAQgiAAgbgPgAgagzQgLAHgGANIgEALIBfAAQgCgHgDgHQgHgMgLgFQgLgHgOAAQgPABgLAGg");
	this.shape_1.setTransform(549.125,19.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("AAhBvIAAh3QAAgTgIgKQgIgKgPAAQgJAAgIAFQgJAFgEAJQgEAKAAALIAAB2IhKAAIAAjWIA1AAIAHAVQAKgKANgHQAUgLAYAAQAZAAAUAMQASAKAMAWQAMAWAAAZIAACCg");
	this.shape_2.setTransform(524.35,19.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("AhICEQgegUgIgnIBGAAQADAKAMAHQANAGAOAAQAVAAANgMQANgNAAgVIAAgHIgHAFQgYAOgcAAQgeAAgZgOQgZgNgOgZQgOgZAAgeQAAgeAOgaQAOgZAZgNQAXgOAgAAQAcAAAYAPQAJAFAIAHIAIgUIA0AAIAAC8QAAAigOAaQgPAZgaANQgaAOgkAAQgtAAgdgWgAgVhYQgMAGgFAMQgHALAAAOQAAAOAHALQAFALAMAHQAMAFAMAAQAOAAALgFQAKgGAHgMQAHgLAAgOQAAgOgHgLQgGgMgLgGQgLgHgOABQgMgBgMAHg");
	this.shape_3.setTransform(490.65,23.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4EBF27").s().p("AAhBvIAAh3QAAgTgHgKQgIgKgPAAQgKAAgIAFQgHAFgFAJQgFAJAAAMIAAB2IhKAAIAAjWIA1AAIAIAVQAJgKANgHQAUgLAYAAQAZAAAUAMQAUALAKAVQAMAUAAAbIAACCg");
	this.shape_4.setTransform(465.95,19.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#4EBF27").s().p("AgkCZIAAjWIBJAAIAADWgAgkhaIAAg+IBJAAIAAA+g");
	this.shape_5.setTransform(447.95,15.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4EBF27").s().p("AAhCSIAAh4QABgSgJgKQgHgKgPAAQgLAAgHAFQgIAFgFAIQgEAKAAALIAAB3IhKAAIAAkjIBKAAIAABbIAMgJQAUgMAXAAQAZAAATAMQATALALAWQALAWgBAaIAACAg");
	this.shape_6.setTransform(430.2,16.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4EBF27").s().p("AAgCLQgjAAgUgUQgUgVAAgjIAAhRIgnAAIAAgRIBfhnIAPAAIAAA/IA2AAIAAA5Ig0AAIAABEQAAALAHAHQAGAGAMABIAcAAIAABAg");
	this.shape_7.setTransform(408.775,16.75);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#4EBF27").s().p("Ag9BkQgbgPgQgbQgPgaAAggQAAghAPgZQAQgaAbgPQAbgPAiAAQAjAAAbAPQAbAPAQAaQAPAZAAAgIgCASIimAAQACAIADAGQAGAOALAGQALAHAPAAQAPAAALgGQAMgFAGgLIBHAAQgMAkgfAWQgeAVgqAAQgiAAgbgPgAgagzQgLAHgGANIgEALIBfAAQgCgHgDgHQgGgLgMgGQgLgHgOAAQgPABgLAGg");
	this.shape_8.setTransform(388.575,19.9);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#4EBF27").s().p("ABdBvIAAh9QgBgSgGgIQgHgJgMAAQgIAAgJAFQgHAGgDAJQgEAIAAALIAAB5IhHAAIAAh9QAAgQgHgKQgGgJgNAAQgHAAgJAFQgHAGgDAJQgEAHgBANIAAB4IhKAAIAAjWIA1AAIAIAVQAKgKAMgHQAUgLAWAAQAWAAASALQANAIAJANQALgNAPgIQAUgLAWAAQAXAAASALQASALAJAUQAJATAAAZIAACHg");
	this.shape_9.setTransform(357.85,19.525);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4EBF27").s().p("Ag+BlQgcgPgQgbQgPgZAAgiQAAggAPgaQAQgbAcgOQAcgPAiAAQAkAAAbAPQAdAOAPAbQAPAaAAAgQAAAigPAZQgPAagcAQQgdAOgjAAQghAAgdgOgAgYgqQgMAHgFALQgHALAAANQAAAPAHAKQAFALAMAHQAMAHAMAAQANAAAMgHQAMgHAGgLQAGgKAAgPQAAgNgGgLQgGgLgMgHQgMgHgNAAQgMAAgMAHg");
	this.shape_10.setTransform(326.625,19.9);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#4EBF27").s().p("AhFBeQgZgTgBgjIBHAAQABALAHAGQAGAHAKAAQAKgBAHgFQAHgFAAgIQAAgHgFgFQgFgEgIgCIgWgFQgTgCgTgHQgPgGgMgMQgLgOAAgZQAAgVALgRQALgPAWgIQAVgJAbAAQApAAAYAUQAZATACAgIhFAAQAAgJgHgGQgHgGgJAAQgKAAgGAFQgGAEAAAIQAAAHAFAEQAFADAIADIAVAFQAZADAPAGQAQAEAMAOQALAOAAAaQAAAVgMARQgMAQgVAJQgXAKgcAAQgrAAgagVg");
	this.shape_11.setTransform(303.675,19.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#4EBF27").s().p("AghBpIAAhBIBDAAIAABBgAghgnIAAhBIBDAAIAABBg");
	this.shape_12.setTransform(281.025,20.2);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#4EBF27").s().p("AhICEQgdgUgJgnIBGAAQAEALAMAGQAMAGAOAAQAVAAANgMQANgNAAgVIAAgHIgHAFQgZAOgbAAQgeAAgZgOQgYgNgPgZQgOgZAAgeQAAgeAOgaQAPgZAYgNQAXgOAgAAQAbAAAZAPQAJAFAIAHIAIgUIA0AAIAAC8QAAAjgOAZQgPAZgaANQgaAOgkAAQgtAAgdgWgAgVhYQgLAGgGAMQgGALAAAOQAAAOAGALQAGALALAHQAMAFAMAAQAOAAALgFQAKgGAIgMQAGgLAAgOQAAgOgGgLQgHgMgLgGQgLgHgOABQgMgBgMAHg");
	this.shape_13.setTransform(262.275,23.85);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#4EBF27").s().p("AAhBvIAAh3QABgTgJgKQgHgKgPAAQgKAAgIAFQgIAFgFAJQgEAKAAALIAAB2IhKAAIAAjWIA1AAIAIAVQAJgKANgHQAVgLAXAAQAaAAATAMQATALALAVQALAUAAAbIAACCg");
	this.shape_14.setTransform(237.6,19.525);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#4EBF27").s().p("AgkCZIAAjWIBJAAIAADWgAgkhaIAAg+IBJAAIAAA+g");
	this.shape_15.setTransform(219.6,15.325);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#4EBF27").s().p("AhDCIQgagPgOgbQgOgZAAgiQAAghAOgZQAPgbAZgOQAZgPAhAAQAdAAAYAPIAFADIAAhYIBJAAIAAEkIg4AAIgHgUQgHAHgIAFQgYAPgdAAQggAAgagOgAgWgJQgMAHgGALQgHALAAAPQAAAPAHAMQAGALAMAHQALAHANAAQAOAAAMgHQAMgHAGgLQAHgMAAgPQAAgPgHgLQgHgLgLgHQgLgHgOAAQgOAAgLAHg");
	this.shape_16.setTransform(200.175,16.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#4EBF27").s().p("AhGBsIAAjWIA0AAIALAZQAIgLAKgGQAQgJAYAAIAUAAIAABCIgeAAQgMAAgJAFQgJAFgEAJQgEAIAAAMIAABug");
	this.shape_17.setTransform(180.875,19.85);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#4EBF27").s().p("AhDBkQgagPgOgaQgOgaAAghQAAghAOgaQAPgZAZgPQAagPAfAAQAfAAAXAPQAIAFAGAFIAIgSIA4AAIAADWIg5AAIgHgRIgOAJQgXAPgfABQgfAAgagPgAgWgsQgMAIgGAKQgHAOAAAMQAAAOAHAMQAGALAMAHQALAIAOAAQANAAAMgIQAMgHAGgLQAHgLgBgPQABgOgHgMQgGgKgMgIQgMgGgNgBQgOABgLAGg");
	this.shape_18.setTransform(157.95,19.95);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#4EBF27").s().p("Ag+BlQgdgPgPgbQgPgZAAgiQAAggAPgaQAPgbAdgOQAcgPAiAAQAkAAAbAPQAcAOAQAbQAPAaAAAgQAAAigPAZQgQAbgcAPQgcAOgjAAQgiAAgcgOgAgYgqQgMAHgFALQgHALAAANQAAAPAHAKQAFALAMAHQAMAHAMAAQANAAAMgHQALgGAHgMQAGgKAAgPQAAgNgGgLQgHgMgLgGQgNgHgMAAQgMAAgMAHg");
	this.shape_19.setTransform(132.425,19.9);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#4EBF27").s().p("AgrCHQgIgFgHgHIgHAUIg4AAIAAkkIBJAAIAABZIAFgDQAYgPAdAAQAgAAAaAPQAZAOAPAaQAOAYAAAjQAAAhgOAaQgPAagZAPQgaAOggAAQgdAAgYgPgAgbgIQgMAGgGALQgHAMAAAPQAAAOAHAMQAGALAMAHQALAHAOAAQANAAAMgHQAMgHAGgLQAHgMAAgPQAAgOgHgMQgGgLgMgGQgMgIgMABQgOgBgMAIg");
	this.shape_20.setTransform(106.925,16.4);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#4EBF27").s().p("AAtBsIgshmIgrBmIg8AAIhFjWIBPAAIAfBzIAzhzIAUAAIA3B0IAeh0IBOAAIhFDWg");
	this.shape_21.setTransform(68.7,19.9);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#4EBF27").s().p("Ag/BlQgcgPgPgbQgPgaAAghQAAgfAPgbQAQgbAbgOQAdgPAiAAQAjAAAcAPQAcAOAQAbQAQAbAAAfQAAAhgQAaQgQAbgcAPQgcAOgjAAQgiAAgdgOgAgYgqQgLAGgHAMQgGAMAAAMQAAAOAGALQAHAMALAGQAMAHAMAAQAOAAALgHQAMgHAGgLQAFgKABgPQgBgNgFgLQgGgLgMgHQgMgHgNAAQgMAAgMAHg");
	this.shape_22.setTransform(39.75,19.9);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#4EBF27").s().p("AA/CMIhyiaIAACaIhKAAIAAkWIBCAAIBvCVIAAiVIBKAAIAAEWg");
	this.shape_23.setTransform(12.55,16.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,595,39.3);


(lib.CTAai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// CTA_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#14431F").s().p("AghBNQgOgGgIgNQgIgLAAgRIAuAAQAAAFACAEQACADAFADQAEACAEAAIAJgCQADgBADgEQADgDAAgFQAAgEgEgEQgEgEgFgBIgPgFIgagIQgKgEgHgJQgIgJAAgRQAAgQAIgKQAGgMAPgGQANgFATgBQASABANAFQAOAHAHALQAHAMAAAPIgsAAQAAgHgEgDQgFgFgGAAQgHAAgEAEQgEACAAAHQAAAEADAEQAEADAFABQAFADAKACQAPAEALAFQALAEAIAJQAHAKAAAQQAAAQgHAMQgIANgPAFQgOAHgUAAQgTgBgOgGg");
	this.shape.setTransform(187.125,50.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#14431F").s().p("AhABQIAAifIBGAAQAQAAAOAIQAOAIAHAMQAIAOAAAQQAAARgIAMQgHANgOAIQgNAHgRAAIgaAAIAAAsgAgUAAIATAAQAFAAAFgCQAFgDADgFQACgEAAgHQAAgGgCgEQgDgGgFgCQgFgDgFAAIgTAAg");
	this.shape_1.setTransform(173.125,50.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#14431F").s().p("AgWBQIAAifIAsAAIAACfg");
	this.shape_2.setTransform(161.4,50.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#14431F").s().p("AgVBQIAAh4IgtAAIAAgnICFAAIAAAnIgtAAIAAB4g");
	this.shape_3.setTransform(150.65,50.075);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#14431F").s().p("AgyBQIAAifIAtAAIAAB3IA4AAIAAAog");
	this.shape_4.setTransform(134.525,50.075);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#14431F").s().p("Ag0BQIAAifIBnAAIAAAlIg7AAIAAAaIA1AAIAAAgIg1AAIAAAbIA9AAIAAAlg");
	this.shape_5.setTransform(121.725,50.075);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#14431F").s().p("AgTBQIg/ifIAzAAIAfBhIAghhIAzAAIg/Cfg");
	this.shape_6.setTransform(106.65,50.075);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#14431F").s().p("AAlBQIgJgbIg5AAIgJAbIgvAAIBAifIAqAAIBBCfgAgTAVIAmAAIgTgzg");
	this.shape_7.setTransform(91.725,50.075);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#14431F").s().p("AATBQIgYgxIgSAAIAAAxIgsAAIAAifIBGAAQARAAAOAHQAOAIAHANQAIANAAAQQAAAQgIAMQgGAJgLAHIAeA6gAgXgCIAUAAQAFAAAFgDQAFgCADgFQACgFAAgFQAAgEgCgFQgCgEgGgDQgEgCgGAAIgUAAg");
	this.shape_8.setTransform(76.025,50.075);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#14431F").s().p("AgVBQIAAh4IgtAAIAAgnICFAAIAAAnIgtAAIAAB4g");
	this.shape_9.setTransform(60.75,50.075);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#14431F").s().p("AgWBPIAAg8Ig3hiIAyAAIAbA7IAdg7IAxAAIg4BhIAAA9g");
	this.shape_10.setTransform(202.15,22.75);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#14431F").s().p("AAmBPIgJgaIg5AAIgKAaIgvAAIBAieIArAAIBACegAgTAVIAmAAIgTgzg");
	this.shape_11.setTransform(187.825,22.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#14431F").s().p("AhJBPIAAieIBAAAQAXAAAUALQATAKAKASQALASAAAWQAAAXgLATQgLASgSAKQgTAKgYgBgAgdAoIARAAQALAAAKgFQAKgGAEgIQAGgKAAgLQAAgKgGgKQgEgIgKgGQgKgFgLAAIgRAAg");
	this.shape_12.setTransform(172.025,22.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#14431F").s().p("AgVBPIAAieIArAAIAACeg");
	this.shape_13.setTransform(159.425,22.75);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#14431F").s().p("AgyBPIAAieIAtAAIAAB3IA4AAIAAAng");
	this.shape_14.setTransform(150.175,22.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#14431F").s().p("AgtBJQgVgLgLgTQgLgSAAgZQAAgYALgTQAMgTAUgKQAUgLAZAAQAaAAAUALQAUAKAMATQALATAAAYQAAAZgLASQgLATgVALQgUALgaAAQgZAAgUgLgAgVglQgJAFgGALQgFAJAAAMQAAANAFAJQAGAKAJAFQAJAGAMAAQANAAAJgGQAKgFAFgKQAFgKAAgMQAAgLgFgKQgGgLgJgFQgKgFgMAAQgLAAgKAFg");
	this.shape_15.setTransform(134.025,22.775);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#14431F").s().p("AAZBPIAAg8IgxAAIAAA8IgsAAIAAieIAsAAIAAA6IAxAAIAAg6IAsAAIAACeg");
	this.shape_16.setTransform(116.025,22.75);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#14431F").s().p("Ag0BPIAAieIBnAAIAAAlIg7AAIAAAZIA1AAIAAAhIg1AAIAAAbIA9AAIAAAkg");
	this.shape_17.setTransform(96.575,22.75);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#14431F").s().p("AATBPIgYgwIgSAAIAAAwIgsAAIAAieIBGAAQARABAOAGQAOAIAHANQAIANAAARQAAAPgIAMQgHAKgLAGIAfA5gAgXgCIAUAAQAHgBADgCQAGgDACgDQACgEAAgGQAAgHgCgDQgDgFgFgCQgFgCgFAAIgUAAg");
	this.shape_18.setTransform(82.625,22.75);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#14431F").s().p("AgtBJQgVgLgLgTQgLgSAAgZQAAgYALgTQAMgTAUgKQAUgLAZAAQAaAAAUALQAUAKAMATQALATAAAYQAAAZgLASQgLATgVALQgUALgaAAQgZAAgUgLgAgVglQgJAFgGALQgFAJAAAMQAAANAFAJQAGAKAJAFQAJAGAMAAQANAAAJgGQAKgFAFgKQAFgKAAgMQAAgLgFgKQgGgLgJgFQgKgFgMAAQgLAAgKAFg");
	this.shape_19.setTransform(64.825,22.775);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#14431F").s().p("AA+BPIgMhbIgqBbIgOAAIgqhaIgNBaIgsAAIAZieIArAAIAlBXIAmhXIArAAIAZCeg");
	this.shape_20.setTransform(44.25,22.75);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#C5FB50").s().p("AyDERQhUhUAAh2IAAiNQAAh2BUhUQBThUB2AAId0AAQB2AABUBUQBTBUABB2IAACNQAAB2hUBUQhTBTh3AAI90AAQh2AAhThTg");
	this.shape_21.setTransform(124,35.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,248,71.3);


(lib.BKGD = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#044B1B").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BKGD, new cjs.Rectangle(0,0,300,600), null);


(lib.HEAD = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.HEADai("synched",0);
	this.instance.setTransform(145.2,65.65,0.5,0.5,0,0,0,290.4,131.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.HEAD, new cjs.Rectangle(0,0,297.5,19.7), null);


(lib.CTA = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// cta
	this.instance = new lib.CTAai("synched",0);
	this.instance.setTransform(0,0,0.5,0.5,0,0,0,154.2,28.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CTA, new cjs.Rectangle(-77.1,-14.2,124,35.7), null);


// stage content:
(lib.SEADisplayccb320x50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [86];
	// timeline functions:
	this.frame_86 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(86).call(this.frame_86).wait(1));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#171717").ss(1,1,1).p("A46j0MAx1AAAIAAHpMgx1AAAg");
	this.shape.setTransform(160,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(87));

	// CTA
	this.instance = new lib.CTA();
	this.instance.setTransform(99.4,21.4);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(72).to({_off:false},0).to({scaleX:1.15,scaleY:1.15,x:101.65,y:20.85},3).to({scaleX:1,scaleY:1,x:99.4,y:21.4},4,cjs.Ease.quadOut).wait(8));

	// HEAD
	this.instance_1 = new lib.HEAD();
	this.instance_1.setTransform(92,91.9,1,1,0,0,0,120,76.9);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({x:132,alpha:1},12,cjs.Ease.quadOut).to({_off:true},59).wait(15));

	// LOGO
	this.instance_2 = new lib.LOGOai("synched",0);
	this.instance_2.setTransform(249.25,27.45,0.5,0.5,0,0,0,162.5,31.1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(72).to({_off:false},0).wait(15));

	// BKGD
	this.instance_3 = new lib.BKGD();
	this.instance_3.setTransform(160,25,1.0667,0.0833,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(87));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(132,24.5,188.5,26);
// library properties:
lib.properties = {
	id: '2F49D00C20C940BA9B927F9153DA0B39',
	width: 320,
	height: 50,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['2F49D00C20C940BA9B927F9153DA0B39'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;