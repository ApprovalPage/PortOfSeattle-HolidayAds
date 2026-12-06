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
	this.shape.graphics.f("#4EBF27").s().p("AjmCqIAshVQBJBOB8AAQB9AAAAg6QAAgdgfgMQgdgMhMgIQgwgEglgJQglgIgigQQghgPgTgbQgSgbAAglQAAhKA8goQA8gpBjAAQCBAABQBBIgrBVQg/g5hngBQgWAAgWACQgRADgWAFQgTAHgMALQgLALABAQQAAAbAeAJQAgAJBFAHIAHAAQAxAEArALQAjAIAhASQAhAQAPAaQAPAcAAAnQABBIg6AsQg6ArhqABQiQAAhfhVg");
	this.shape.setTransform(23.05,25.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("AjaDwIAAneIGvAAIAABbIlOAAIAABjIEmAAIAABbIkmAAIAABpIFVAAIAABcg");
	this.shape_1.setTransform(74.85,25.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("ABgBnIhgjGIhfDGQhYAYhDBCIDDmBIBvAAIDDGBQhDhChYgYg");
	this.shape_2.setTransform(130.075,20.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("AC9BZQgjgpgwgXQgzgZg3AAQg2AAgzAZQgwAXgjApIhtAAQAshRBOgvQBRgxBeAAQBfAABRAxQBOAvAsBRg");
	this.shape_3.setTransform(130.075,40.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAQAzQgMAAgIgIQgIgJAAgMIAAgrIgPAAIAAgCIAagbIABAAIAAARIAbAAIAAAMIgbAAIAAAqQAAAJAFAEQAFAFAIAAIAJAAIAAAMg");
	this.shape_4.setTransform(218.95,44.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgWAqIAAhTIAKAAIACAMQAIgNASABIAHAAIAAAMIgIAAQgMAAgFAHQgHAHAAAMIAAAtg");
	this.shape_5.setTransform(213.55,45.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgfAfQgNgMAAgTQAAgMAGgKQAGgKAKgGQALgFALAAQAMAAALAFQAKAHAGAJQAGAKAAAMQAAANgGAJQgGAKgKAHQgJAFgOAAQgSAAgNgNgAgWgWQgIAJAAANQAAAOAIAIQAKAKAMgBQANABAKgKQAIgIAAgOQAAgNgIgJQgKgIgNgBQgMABgKAIg");
	this.shape_6.setTransform(204.75,45.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgrA6IAAhyIAJAAIACANQAGgGAJgEQAIgEAKAAQAMAAAKAFQAKAGAGAKQAFAJAAAOQAAASgMAMQgMANgTAAQgIAAgIgDQgJgEgGgGIAAApgAgWgkQgJAJAAAOQAAANAJAIQAKAJAMAAQANAAAJgJQAJgIAAgNQAAgOgJgJQgJgJgNAAQgMAAgKAJg");
	this.shape_7.setTransform(194.5,46.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgWAqIAAhTIAKAAIACAMQAIgNASABIAHAAIAAAMIgIAAQgMAAgFAHQgHAHABAMIAAAtg");
	this.shape_8.setTransform(186.35,45.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgGA5IAAhUIANAAIAABUgAgGgpIAAgPIANAAIAAAPg");
	this.shape_9.setTransform(180.725,43.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAlA3IgLgbIgzAAIgLAbIgPAAIAthtIAMAAIAuBtgAgVAQIAqAAIgVgzg");
	this.shape_10.setTransform(173.25,43.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgGA6IAAhzIANAAIAABzg");
	this.shape_11.setTransform(259.325,25.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgWAmQgJgEgHgLQgFgLAAgMQAAgSAMgNQANgMASAAQAJAAAJAEQAJAEAGAHIABgNIALAAIAABTIgLAAIgBgNQgGAHgJAEQgJAEgJAAQgMAAgKgGgAgVgVQgJAJAAAMQAAANAJAJQAJAJAMAAQAOAAAIgJQAJgJAAgNQAAgMgJgJQgIgJgOAAQgMAAgJAJg");
	this.shape_12.setTransform(251.5,26.725);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAYArIAAguQAAgNgFgHQgHgHgKAAQgLAAgGAIQgIAJAAALIAAAtIgNAAIAAhTIAJAAIADANQAFgIAHgDQAJgEAIAAQAOAAAKAKQAJAKAAAQIAAAxg");
	this.shape_13.setTransform(241.4,26.625);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgfAgQgNgNAAgTQAAgLAGgLQAGgKAKgFQAKgGAMAAQAMAAALAGQAKAFAGAKQAGALAAALQAAAMgGALQgGAKgKAFQgLAGgMAAQgSAAgNgMgAgVgVQgJAIAAANQAAAOAJAIQAIAJANAAQANAAAJgJQAJgIAAgOQAAgNgJgIQgJgJgNAAQgNAAgIAJg");
	this.shape_14.setTransform(231.175,26.725);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgGA5IAAhTIANAAIAABTgAgGgpIAAgPIANAAIAAAPg");
	this.shape_15.setTransform(224.025,25.225);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AARAzQgOAAgHgIQgHgHgBgOIAAgqIgOAAIAAgDIAZgbIACAAIAAASIAbAAIAAAMIgbAAIAAApQAAAJAEAEQAFAFAJAAIAJAAIAAAMg");
	this.shape_16.setTransform(218.8,25.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgWAmQgKgEgGgLQgGgLAAgMQAAgSANgNQANgMASAAQAIAAAKAEQAJAEAFAHIACgNIALAAIAABTIgLAAIgCgNQgFAHgJAEQgKAEgIAAQgMAAgKgGgAgVgVQgJAJAAAMQAAANAJAJQAJAJAMAAQANAAAJgJQAJgIAAgOQAAgNgJgIQgJgJgNAAQgMAAgJAJg");
	this.shape_17.setTransform(210.025,26.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAYArIAAguQAAgNgFgHQgGgHgLAAQgKAAgHAIQgIAJAAALIAAAtIgOAAIAAhTIAKAAIADANQAFgIAHgDQAJgEAIAAQAPAAAJAKQAJALAAAPIAAAxg");
	this.shape_18.setTransform(199.9,26.625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgWArIAAhUIAJAAIADANQAIgOASAAIAHAAIAAANIgJAAQgKAAgHAHQgGAIAAAMIAAAtg");
	this.shape_19.setTransform(192.45,26.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgVAmQgKgFgFgKQgGgKAAgNQAAgMAGgKQAFgKAKgFQAKgGALAAQANAAAJAGQAKAGAFAKQAGALAAAKIgBAFIhHAAQACAMAIAHQAJAHAKAAQAJAAAHgEQAHgDADgHIAOAAQgFAOgLAGQgKAHgOAAQgLAAgKgGgAgSgYQgIAGgCAMIA5AAQgCgMgIgGQgIgHgLAAQgKAAgIAHg");
	this.shape_20.setTransform(183.875,26.725);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AARAzQgOAAgHgIQgIgHAAgOIAAgqIgPAAIAAgDIAagbIACAAIAAASIAaAAIAAAMIgaAAIAAApQAAAJAEAEQAFAFAIAAIAKAAIAAAMg");
	this.shape_21.setTransform(175.825,25.825);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AAYArIAAguQAAgNgGgHQgGgHgKAAQgKAAgIAIQgHAIAAAMIAAAtIgOAAIAAhTIAKAAIADANQAEgHAIgEQAJgEAHAAQAPAAAKAKQAIAKABAQIAAAxg");
	this.shape_22.setTransform(167.95,26.625);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgGA3IAAhtIANAAIAABtg");
	this.shape_23.setTransform(160.675,25.475);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgWAmQgKgFgGgKQgGgLAAgMQAAgTANgLQAMgNATAAQAJAAAJAEQAJAEAFAHIACgOIALAAIAABVIgLAAIgCgOQgGAHgIAEQgIAEgKAAQgMAAgKgGgAgVgVQgJAIAAANQAAAOAJAJQAJAIAMAAQAOAAAIgIQAJgJAAgOQAAgNgJgIQgJgJgNAAQgMAAgJAJg");
	this.shape_24.setTransform(270.125,8.25);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AAwArIAAgxQAAgLgFgHQgEgGgKAAQgJAAgHAIQgGAIgBALIAAAuIgLAAIAAgxQAAgMgGgGQgEgGgJAAQgKAAgHAIQgGAHAAAMIAAAuIgNAAIAAhUIAJAAIACAMQAGgHAHgDQAGgDAIAAQAKAAAGAEQAGAEADAIQAFgIAHgEQAHgEAKAAQANAAAJAJQAHAIABAPIAAA1g");
	this.shape_25.setTransform(257.6,8.175);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgfAgQgNgNAAgTQAAgMAGgJQAGgKAKgGQAKgGAMAAQAOAAAJAGQAKAFAGALQAGAJAAAMQAAANgGAKQgGAJgKAGQgLAGgMAAQgTAAgMgMgAgVgVQgJAJAAAMQAAANAJAKQAIAIANAAQAOAAAJgIQAIgJABgOQgBgNgIgIQgJgJgOAAQgNAAgIAJg");
	this.shape_26.setTransform(244.95,8.25);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgUAmQgJgFgHgKQgGgKAAgNQAAgNAGgIQAGgLAKgFQAJgGAMAAQAPAAALAIQALAIAEAOIgNAAQgDgIgIgFQgHgEgKAAQgLAAgJAJQgJAJAAAMQAAAMAJAKQAJAJALAAQAJAAAIgFQAIgEADgJIAOAAQgEAPgMAHQgKAJgQAAQgLAAgKgGg");
	this.shape_27.setTransform(235.05,8.25);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgWAmQgKgFgGgKQgGgLABgMQAAgTAMgLQAMgNATAAQAKAAAIAEQAJAEAFAHIACgOIALAAIAABVIgMAAIgBgOQgFAHgJAEQgIAEgKAAQgMAAgKgGgAgVgVQgJAIAAANQAAAOAJAJQAJAIAMAAQAOAAAIgIQAJgKAAgNQAAgMgJgJQgIgJgOAAQgMAAgJAJg");
	this.shape_28.setTransform(224.3,8.25);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgGA3IAAhgIghAAIAAgNIBPAAIAAANIghAAIAABgg");
	this.shape_29.setTransform(215.925,7);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgYAGIAAgLIAxAAIAAALg");
	this.shape_30.setTransform(209.175,8.1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgVAmQgJgFgHgKQgFgKAAgNQAAgMAFgJQAGgLAKgFQAJgGAMAAQAMAAALAGQAJAFAGALQAFAKAAALIgBAFIhHAAQACAMAIAHQAIAHALAAQAKAAAFgEQAIgEADgGIAPAAQgGAMgLAIQgLAHgNAAQgKAAgLgGgAgSgYQgJAHgBAKIA6AAQgDgKgHgHQgJgHgLABQgLgBgHAHg");
	this.shape_31.setTransform(200.7,8.25);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgGA5IAAhxIANAAIAABxg");
	this.shape_32.setTransform(193.725,6.725);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AAQA0QgNAAgHgJQgIgIAAgNIAAgqIgPAAIAAgDIAagcIACAAIAAASIAaAAIAAANIgaAAIAAApQgBAJAFAFQAEAEAKAAIAJAAIAAANg");
	this.shape_33.setTransform(188.55,7.35);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AAQA0QgMAAgIgJQgIgIAAgNIAAgqIgOAAIAAgDIAZgcIACAAIAAASIAaAAIAAANIgaAAIAAApQgBAJAFAFQAEAEAKAAIAJAAIAAANg");
	this.shape_34.setTransform(182.35,7.35);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgWAmQgLgGgFgJQgGgLAAgMQAAgSANgMQAMgNATAAQAKAAAIAEQAJAEAGAHIABgOIALAAIAABVIgLAAIgCgOQgGAIgIADQgIAEgKAAQgLAAgLgGgAgVgVQgJAJAAAMQAAANAJAKQAJAIAMAAQAOAAAIgIQAJgJAAgOQAAgNgJgIQgJgJgNAAQgMAAgJAJg");
	this.shape_35.setTransform(173.525,8.25);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgVAmQgKgGgFgJQgGgJAAgOQAAgNAGgIQAEgKALgGQAJgGAMAAQAMAAALAGQAKAFAFALQAFAJAAAMIAAAFIhIAAQACALAIAIQAJAHAKAAQAKAAAGgEQAHgEADgGIAPAAQgHANgJAHQgMAHgNAAQgLAAgKgGgAgSgYQgIAGgCALIA5AAQgBgKgJgHQgHgHgMABQgKgBgIAHg");
	this.shape_36.setTransform(163.475,8.25);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgbAvQgLgKAAgQIANAAQAAAKAIAGQAHAGALAAQAKAAAHgFQAIgGAAgIIgBgEIgBgDIgDgDIgDgCIgHgEIgEgBIgEgBIgEgBQgKgCgKgDQgOgHgBgMIAAgGQgBgNALgJQALgIAPAAQARAAAKAJQAKAIgBAPIgNAAQAAgIgHgGQgFgFgLAAQgKAAgGAFQgHAEAAAIIABAEIACAEIAEADIAIAEIALADIAUAHQAOAFACAMIAAAHQAAAKgEAHQgGAIgJAEQgIADgLAAQgRAAgLgJg");
	this.shape_37.setTransform(153.85,6.975);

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
	this.shape.graphics.f("#4EBF27").s().p("ABFCoIhEifIhDCfIhdAAIhtlOIB8AAIAwCzIBQiyIAgAAIBUC0IAwi1IB5AAIhrFOg");
	this.shape.setTransform(441.775,98.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("AhgCcQgqgXgYgqQgYgpAAgyQAAgyAYgpQAYgpAqgXQArgXA1AAQA2AAArAXQAqAXAYAoQAYAoAAAyQAAAJgDAUIkDAAQACAMAFAKQAJAVARAKQASALAYAAQAXAAARgJQAUgKAIgQIBvAAQgUA6gvAgQgwAhhAAAQg1AAgrgXgAgqhQQgRALgJAUQgEAIgCAJICUAAQgCgMgGgKQgKgSgRgJQgQgJgXAAQgYAAgSAKg");
	this.shape_1.setTransform(397.2,98.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("AA0CtIAAi7QAAgcgMgRQgNgQgXAAQgQAAgMAIQgNAJgHAOQgGANgBATIAAC5IhzAAIAAlOIBTAAIAMAhQAOgRAUgLQAegQAnAAQAoAAAfASQAeARARAhQARAgAAAqIAADLg");
	this.shape_2.setTransform(358.575,97.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("AhxDPQgugigNg8IBtAAQAHASASAIQATALAWgBQAhAAAUgTQAUgTAAgjIAAgJIgLAHQglAWgtAAQgxAAglgVQgmgWgVgnQgWgkAAgxQAAgwAWgmQAVgnAmgWQAngVAvAAQAsAAAmAXQAPAIAMAMIAMggIBRAAIAAEmQAAA1gWAnQgWAogpAVQgpAVg4AAQhGAAgughgAghiKQgSAKgJARQgKARAAAXQAAAWAKARQAJASASAKQARAIAVAAQAWAAARgIQARgLAKgRQAJgQAAgXQAAgXgJgRQgKgRgRgKQgRgKgWAAQgWAAgQAKg");
	this.shape_3.setTransform(306.125,104.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4EBF27").s().p("AA0CtIAAi7QAAgcgMgRQgNgQgXAAQgQAAgMAIQgNAJgHAOQgHAOAAASIAAC5IhzAAIAAlOIBTAAIAMAhQAOgRAUgLQAegQAnAAQAoAAAfASQAeARARAhQARAgAAAqIAADLg");
	this.shape_4.setTransform(267.675,97.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#4EBF27").s().p("Ag5DvIAAlOIByAAIAAFOgAg4iNIAAhhIBxAAIAABhg");
	this.shape_5.setTransform(239.6,91.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4EBF27").s().p("AA0DkIAAi8QAAgdgMgPQgNgQgXAAQgQAAgMAIQgNAIgHAOQgHAOAAARIAAC7IhzAAIAAnHIBzAAIAACNQAJgIALgGQAfgSAjAAQAoAAAdATQAeASARAhQAQAhAAArIAADIg");
	this.shape_6.setTransform(211.975,92.325);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4EBF27").s().p("AAyDZQg3AAggggQgfggAAg4IAAh+Ig9AAIAAgbICVigIAXAAIAABjIBVAAIAABYIhRAAIAABrQAAARAKALQALAKARAAIAtAAIAABlg");
	this.shape_7.setTransform(178.65,93.425);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#4EBF27").s().p("AhfCcQgqgXgZgqQgXgoAAgzQAAgyAXgpQAZgoAqgYQAqgXA1AAQA2AAAqAXQAsAYAXAnQAYAogBAyQABAJgDAUIkDAAQACAMAFAKQAKAVARAKQASALAXAAQAXAAARgJQATgJAJgRIBuAAQgSA6gwAgQgvAhhBAAQg1AAgqgXgAgphQQgRALgKAUQgEAIgCAJICVAAQgDgMgFgKQgKgSgRgJQgRgJgXAAQgXAAgSAKg");
	this.shape_8.setTransform(147.15,98.325);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#4EBF27").s().p("ACQCtIAAjEQAAgbgKgNQgLgOgTAAQgNAAgMAIQgLAHgGAPQgFAOgBAQIAAC+IhvAAIAAjEQAAgZgLgPQgLgOgTAAQgMAAgMAIQgLAIgGAPQgGANAAASIAAC8Ih0AAIAAlOIBTAAIAMAhQAQgRATgKQAdgRAjAAQAjAAAcARQAVANAOAUQAQgUAXgNQAggRAjAAQAjAAAdARQAbARAPAfQAPAfAAAmIAADTg");
	this.shape_9.setTransform(99.325,97.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4EBF27").s().p("AhhCcQgrgWgagpQgXgpAAg0QAAgzAXgpQAZgoAsgXQArgXA3AAQA2AAAsAXQAsAYAXAoQAZAogBAzQABA0gZApQgYApgrAWQgrAXg3AAQg3AAgrgXgAgmhDQgRALgKARQgKASAAAVQAAAWAKASQAKASASAKQARAKAVAAQAVAAARgKQARgKAKgSQAKgRAAgXQAAgWgKgRQgJgRgSgLQgRgJgWAAQgVAAgRAJg");
	this.shape_10.setTransform(50.7,98.325);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#4EBF27").s().p("AhrCTQgogfgCg2IBuAAQABASAMAJQALAKAQAAQAPAAALgIQALgIAAgNQgBgMgHgGQgKgHgLgDIghgHQghgFgbgJQgagKgRgUQgSgWAAgmQAAghASgZQATgYAggOQAigNAqAAQBAAAAmAeQAmAfADAyIhrAAQAAgQgLgIQgKgJgPAAQgPAAgKAHQgJAHAAANQAAALAIAGQAIAGAMADQAPAEASACQApAIAWAHQAXAIASAVQATAWgBAoQAAAigSAaQgTAagiAOQggAOgtAAQhEAAgoggg");
	this.shape_11.setTransform(14.95,98.325);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#4EBF27").s().p("Ag0CjIAAhkIBpAAIAABkgAg0g9IAAhlIBpAAIAABlg");
	this.shape_12.setTransform(440.125,31.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#4EBF27").s().p("AhxDOQgvgigMg7IBtAAQAGARATAKQAUAJAVAAQAhAAAUgTQAUgTAAgiIAAgKIgLAGQglAXgtAAQgxAAglgWQglgUgWgnQgWgmAAgwQAAgwAWgnQAWgmAlgWQAmgVAwAAQAtAAAlAXQAPAIAMALIAMgfIBRAAIAAEmQAAA1gWAnQgWAogpAVQgpAVg4AAQhGAAgugigAghiKQgSAKgJARQgKASAAAWQAAAWAKARQAKASARAKQARAJAVAAQAVAAASgJQARgKAKgSQAJgRAAgWQAAgWgJgSQgKgRgRgKQgRgKgWAAQgWAAgQAKg");
	this.shape_13.setTransform(410.975,37.225);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#4EBF27").s().p("AA0CtIAAi7QAAgcgMgRQgNgQgXAAQgPAAgNAIQgNAJgHAOQgHAOAAASIAAC5IhzAAIAAlOIBTAAIAMAhQAOgRAUgLQAegQAnAAQAoAAAfASQAeASARAgQARAgAAAqIAADLg");
	this.shape_14.setTransform(372.525,30.475);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#4EBF27").s().p("Ag5DvIAAlOIByAAIAAFOgAg4iNIAAhhIBxAAIAABhg");
	this.shape_15.setTransform(344.45,23.9);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#4EBF27").s().p("AhpDTQgogXgWgpQgWgpAAgzQAAg0AWgoQAWgpAogWQAngXAzAAQAtAAAmAXIAIAFIAAiJIByAAIAAHGIhXAAIgLgeQgLAKgNAIQglAXguAAQgyAAgogWgAgjgOQgRAKgLARQgKASAAAYQAAAYAKARQAKATASAKQASAKAVAAQAWAAASgKQASgLAKgSQAKgTAAgWQAAgWgKgTQgKgRgSgLQgTgLgVAAQgUAAgTALg");
	this.shape_16.setTransform(314.225,25.575);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#4EBF27").s().p("AhuCoIAAlOIBSAAIAQAnQANgQARgKQAagOAkAAIAfAAIAABnIguAAQgUAAgNAHQgNAHgHAPQgHAOgBARIAACsg");
	this.shape_17.setTransform(284.15,30.975);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#4EBF27").s().p("AhpCbQgpgWgVgpQgWgoAAg0QAAg0AWgoQAWgoAogWQAogXAyAAQAvAAAlAXQALAHAKAIIANgcIBXAAIAAFOIhZAAIgLgbQgKAIgLAHQglAXgvAAQgyAAgogXgAgkhFQgRALgKASQgKARAAAXQAAAXAKASQAKASASALQARAKAWAAQAWAAASgKQASgMAKgRQAKgTAAgWQAAgWgKgSQgLgRgRgMQgSgKgWAAQgWAAgSAKg");
	this.shape_18.setTransform(248.475,31.1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#4EBF27").s().p("AhiCcQgrgWgYgpQgYgogBg1QABg0AYgoQAYgoArgXQAtgXA1AAQA4AAAqAXQAtAXAYApQAYApAAAyQAAA0gYApQgZApgrAWQgrAXg4AAQg1AAgtgXgAgmhCQgRAKgKARQgJARAAAWQAAAXAJARQALASAQAKQASAKAUAAQAWAAASgKQAQgKALgSQAJgRAAgXQAAgWgJgRQgKgSgSgJQgQgKgXAAQgWAAgQAKg");
	this.shape_19.setTransform(208.7,31.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#4EBF27").s().p("AhDDSQgNgIgLgKIgLAeIhXAAIAAnGIByAAIAACLIAIgGQAlgXAuAAQAzAAAnAXQAoAWAWAoQAWAoAAA0QAAA0gWApQgWAogoAXQgnAWgzAAQguAAglgXgAgrgOQgSALgKARQgKATAAAWQAAAWAKATQAKATASAKQASAKAWAAQAVAAASgKQASgLAKgSQAKgRAAgYQAAgYgKgRQgKgRgSgLQgSgKgVAAQgWAAgSAKg");
	this.shape_20.setTransform(169.025,25.575);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#4EBF27").s().p("ABFCnIhEieIhDCeIhdAAIhtlNIB8AAIAvCzIBRiyIAgAAIBUC0IAwi1IB5AAIhrFNg");
	this.shape_21.setTransform(109.525,31.05);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#4EBF27").s().p("AhiCcQgrgWgYgpQgYgpAAg0QAAgzAYgpQAYgoArgXQArgXA3AAQA4AAAqAXQAtAXAYApQAXApAAAyQAAA0gXApQgYApgsAWQgsAXg3AAQg2AAgsgXgAgmhCQgRAKgKARQgKASAAAVQAAAWAKASQALASARAKQARAKAUAAQAWAAARgKQASgKAJgSQAKgTAAgVQAAgVgKgSQgJgSgSgJQgQgKgXAAQgWAAgQAKg");
	this.shape_22.setTransform(64.4,31.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#4EBF27").s().p("ABiDZIixjwIAADwIh0AAIAAmxIBnAAICuDqIAAjqIByAAIAAGxg");
	this.shape_23.setTransform(22,26.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,468.7,128.5);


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
	this.shape.graphics.f("#14431F").s().p("AgzBOIAAibIBlAAIAAAkIg6AAIAAAZIA0AAIAAAfIg0AAIAAAbIA8AAIAAAkg");
	this.shape.setTransform(250.975,27.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#14431F").s().p("AggBLQgOgGgIgMQgIgLAAgRIAtAAQAAAFADAEQACAEAEABQAEACAEAAQAGAAADgBQAEgCACgDQADgEgBgDQAAgGgDgDQgEgDgFgCIgPgEQgKgCgPgGQgLgFgGgIQgIgJABgRQAAgOAGgLQAIgLAOgGQANgGASAAQASAAANAGQAOAHAGAKQAHAMAAAPIgrAAQAAgHgFgEQgFgEgFAAQgGAAgFAEQgEADAAAFQAAAFAEADQADADAFACIAPAEIAZAJQALAEAHAJQAIAKAAAQQAAAPgIAMQgHAMgOAGQgOAGgUAAQgTAAgNgHg");
	this.shape_1.setTransform(237.4,27.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#14431F").s().p("AATBOIgYgwIgSAAIAAAwIgrAAIAAibIBEAAQATAAAMAHQAOAHAHANQAIANAAAPQAAARgIAKQgHALgKAFIAdA5gAgXgDIAUAAQAFAAAFgCQAEgCADgFQADgEAAgGQAAgEgDgFQgEgFgDgCQgFgCgFAAIgUAAg");
	this.shape_2.setTransform(223.5,27.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#14431F").s().p("AgjBIQgPgJgJgPQgJgOAAgTIAAheIAtAAIAABeQAAAIACAFQAEAFAFAEQAGADAGAAQAHAAAGgDQAFgEADgFQADgFAAgIIAAheIAtAAIAABeQAAAUgJANQgIAPgQAJQgQAIgUAAQgTAAgQgIg");
	this.shape_3.setTransform(207.2,27.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#14431F").s().p("AgsBIQgUgLgLgSQgLgTAAgYQAAgXALgTQALgSAUgLQAUgKAYAAQAaAAAUAKQAUALAKASQALATAAAXQAAAYgLATQgKASgUALQgUAKgaAAQgYAAgUgKgAgVgkQgJAGgFAJQgFAKgBALQABAMAFAKQAFAJAJAGQAKAFALAAQAMAAAJgFQAKgFAGgKQAEgLAAgLQAAgKgEgLQgGgJgKgGQgJgFgMAAQgLAAgKAFg");
	this.shape_4.setTransform(189.65,27.175);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#14431F").s().p("AgpBHQgTgKgLgTQgLgSAAgYQAAgXALgSQALgTATgKQATgLAXAAQAUAAASAJQASAIALAPQALAOADAVIgsAAQgEgNgKgHQgJgHgNAAQgKAAgKAFQgJAGgEAJQgFAKAAALQAAAMAFAKQAEAJAJAGQAKAFAKAAQAMAAALgIQAKgIADgNIAtAAQgEAVgLAPQgLAQgRAIQgSAJgVAAQgXAAgTgLg");
	this.shape_5.setTransform(171.525,27.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#14431F").s().p("AAjBOIg/hWIAABWIgpAAIAAibIAlAAIA9BTIAAhTIApAAIAACbg");
	this.shape_6.setTransform(154.075,27.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#14431F").s().p("AgtBIQgUgLgKgSQgLgTAAgYQAAgXALgTQAKgSAUgLQAVgKAYAAQAaAAATAKQAUALALASQALATAAAXQAAAYgLATQgLASgUALQgTAKgaAAQgYAAgVgKgAgUgkQgKAGgFAJQgGAKABALQgBAMAGAKQAFAJAKAGQAKAFAKAAQAMAAAKgFQAIgFAGgKQAFgKABgMQgBgLgFgKQgGgKgIgFQgKgFgMAAQgKAAgKAFg");
	this.shape_7.setTransform(136.25,27.175);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#14431F").s().p("AgpBHQgSgKgMgTQgLgSAAgYQAAgWALgTQAMgTASgKQATgLAXAAQAUAAASAJQASAIALAPQALAOADAVIgsAAQgEgNgKgHQgKgHgMAAQgKAAgKAFQgJAGgEAJQgFAKAAALQAAAMAFAKQAEAJAJAGQAKAFAKAAQAMAAALgIQAKgIADgNIAtAAQgEAVgLAPQgLAQgRAIQgSAJgVAAQgXAAgTgLg");
	this.shape_8.setTransform(118.125,27.175);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#14431F").s().p("AgpBHQgTgKgLgTQgLgSAAgYQAAgXALgSQALgTATgKQAUgLAWAAQAVAAASAJQARAIALAPQAKAOAEAVIgsAAQgEgNgKgHQgJgHgNAAQgLAAgIAFQgJAFgFAKQgFAKAAALQAAAMAFAKQAFAKAJAFQAIAFALAAQAMAAALgIQAKgIADgNIAtAAQgDAUgLAQQgMAQgRAIQgSAJgVAAQgWAAgUgLg");
	this.shape_9.setTransform(95.675,27.175);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#14431F").s().p("AgUBOIAAh2IgsAAIAAglICBAAIAAAlIgrAAIAAB2g");
	this.shape_10.setTransform(75.75,27.2);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#14431F").s().p("AgVBOIAAibIArAAIAACbg");
	this.shape_11.setTransform(65.25,27.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#14431F").s().p("AggBLQgPgGgHgMQgIgMAAgQIAtAAQAAAFADAEQACAEAEABQAEACAEAAQAFAAAEgBQAEgCACgDQACgDAAgEQAAgGgEgDQgEgEgFgBIgNgEQgNgDgNgFQgKgEgHgJQgIgKABgQQgBgPAIgKQAGgLAOgGQAOgGASAAQARAAANAGQAOAGAGALQAIAMgBAPIgrAAQAAgHgEgEQgFgEgFAAQgGAAgGAEQgDADAAAFQAAAEADAEQAEADAFACIAOAEQAUAGAHADQAIADAKAKQAHAKAAAQQAAAQgIALQgIAMgOAGQgNAGgUAAQgTAAgNgHg");
	this.shape_12.setTransform(54.65,27.175);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#14431F").s().p("AgVBOIAAibIArAAIAACbg");
	this.shape_13.setTransform(44,27.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#14431F").s().p("AgTBOIg+ibIAzAAIAeBeIAgheIAxAAIg9Cbg");
	this.shape_14.setTransform(32.2,27.2);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#C5FB50").s().p("AxuEAQhpAAhMhLQhLhLAAhqQAAhoBLhMQBMhLBpAAMAjdAAAQBpAABLBLQBMBMAABoQAABphMBMQhLBLhpAAg");
	this.shape_15.setTransform(139.075,25.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,278.2,51.2);


(lib.BODYai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// BODY_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgQARIAAghIAhAAIAAAhg");
	this.shape.setTransform(139.525,113.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAdBqIgvhEIgSAAIAABEIggAAIAAjTIAgAAIAAB1IASAAIAsg9IAlAAIg2BKIA8BRg");
	this.shape_1.setTransform(129.1,105.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAWQAHgKAJgGQANgHARAAIAPAAIAAAdIgSAAQgMAAgJAGQgJAFgEAKQgFAJAAAMIAABUg");
	this.shape_2.setTransform(115.25,107.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgqBHQgUgKgKgTQgLgSAAgYQAAgXALgSQALgTATgKQATgLAXAAQAXAAAUALQATAKALATQALAUAAAVQAAAXgLATQgLATgTAKQgTALgYAAQgXAAgTgLgAgagsQgMAHgGALQgHAMAAAOQAAAPAHAMQAGALAMAHQAMAHAOAAQAPAAALgHQAMgGAHgMQAGgMAAgPQAAgOgGgMQgHgMgMgGQgLgHgPAAQgOAAgMAHg");
	this.shape_3.setTransform(99.025,107.925);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AApBOIgphgIgoBgIgaAAIg0ibIAiAAIAiBqIAthoIAKAAIAuBqIAjhsIAhAAIg0Cbg");
	this.shape_4.setTransform(77.425,107.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgrBhQgTgKgKgTQgKgSAAgYQAAgXAKgSQAKgTATgKQASgLAYAAQAVAAASALQAHAEAHAGIAAhJIAfAAIAADTIgYAAIgFgUQgHAIgJAFQgSALgVAAQgYAAgSgLgAgZgSQgMAGgGAMQgHALAAAPQAAAPAHAMQAHAMALAHQAOAGAMAAQAPAAAMgHQAMgGAGgMQAHgMAAgPQAAgPgHgLQgGgLgNgHQgKgHgQAAQgOAAgMAHg");
	this.shape_5.setTransform(47.75,105.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAnBQIAAhXQAAgUgJgMQgKgLgRAAQgLAAgKAGQgJAGgGAKQgFALAAALIAABWIggAAIAAibIAXAAIAFAWQAIgLAMgHQAOgIASAAQASAAAOAJQAOAIAIAPQAHAPAAATIAABdg");
	this.shape_6.setTransform(29.175,107.725);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgsBHQgRgKgLgTQgLgTAAgXQAAgWALgTQAKgTASgKQAUgKAWAAQAVAAASAKQAKAGAIAIIAEgVIAZAAIAACbIgaAAIgEgVQgHAIgKAGQgRALgWAAQgWAAgUgLgAgZgsQgMAGgHAMQgHANAAANQABAOAGANQAHAMAMAGQANAHAMAAQAOAAANgGQAMgHAGgMQAHgMAAgPQAAgOgHgMQgHgMgLgGQgNgIgOAAQgMAAgNAIg");
	this.shape_7.setTransform(9.15,107.95);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgPAVQAIgCAFgGQACgHAAgIIgRAAIAAgjIAiAAIAAAgQAAARgIALQgJAMgPADg");
	this.shape_8.setTransform(443.85,84.7);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhHBqIAAgcIANAAQALAAAHgDQAGgCAGgHQAGgKAEgKIAEgHIhEiQIAjAAIAxBuIAvhuIAiAAIhJCeQgKAWgHAKQgJALgMAFQgMAFgPAAg");
	this.shape_9.setTransform(433.6,79.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgrBHQgSgKgLgUQgLgSAAgXQAAgWALgTQALgTASgKQATgLAWABQAWgBASALQAJAGAIAHIAEgUIAZAAIAACbIgaAAIgEgUQgHAIgJAFQgSALgWAAQgWAAgTgLgAgZgsQgMAGgHANQgGAMAAANQAAAOAHANQAHAMALAHQAMAGAOAAQAPAAALgGQAMgHAHgMQAGgMAAgPQAAgPgGgKQgHgNgMgGQgMgIgOABQgNgBgNAIg");
	this.shape_10.setTransform(414.325,76.6);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgPBqIAAjTIAfAAIAADTg");
	this.shape_11.setTransform(401,73.8);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AhSBsIAAjTIAWAAIAGAWQAIgJAKgGQASgLAVAAQAXAAASALQATALAKASQAKATAAAXQAAAXgKASQgKATgTAKQgSALgXAAQgWAAgRgLQgIgEgGgGIAABJgAgahGQgMAGgHAMQgHANAAAOQAAAOAHAMQAHAMAMAHQALAGAPAAQAOAAAMgGQAMgHAHgMQAGgMAAgOQAAgOgGgNQgHgLgMgHQgNgHgNAAQgOAAgMAHg");
	this.shape_12.setTransform(387.75,79.175);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgPAVQAIgDAFgFQACgHAAgIIgRAAIAAgjIAiAAIAAAgQABASgKAKQgIAMgPADg");
	this.shape_13.setTransform(366.45,84.7);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AhSBsIAAjTIAWAAIAGAWQAHgJAKgGQATgLAUAAQAYAAASALQASALALASQAKATAAAXQAAAYgKARQgLATgSAKQgSALgYAAQgVAAgSgLQgHgEgGgGIAABJgAgbhGQgMAHgGALQgHAMAAAPQAAAPAHALQAGAMAMAHQAMAGAPAAQAOAAAMgGQALgHAHgMQAHgKgBgQQABgPgHgMQgHgMgLgGQgNgHgNAAQgOAAgNAHg");
	this.shape_14.setTransform(353.9,79.175);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgqBHQgUgKgKgTQgLgTAAgXQAAgVALgUQAKgSAUgLQATgLAXAAQAYAAATALQATALALASQALATAAAWQAAAYgLASQgLATgTAKQgTALgYAAQgXAAgTgLgAgZgsQgNAHgGALQgHAMAAAOQAAAPAHAMQAHAMAMAGQALAHAOAAQAOAAANgHQAMgGAGgMQAHgNAAgOQAAgNgHgNQgGgLgMgHQgMgHgPAAQgOAAgLAHg");
	this.shape_15.setTransform(333.825,76.575);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAnBqIAAhXQAAgVgJgLQgKgLgRAAQgLAAgKAFQgJAHgGAKQgFAJAAAMIAABXIggAAIAAjTIAgAAIAABKQAHgIAKgGQAPgIARAAQASAAAOAIQANAJAIAPQAHAPAAATIAABdg");
	this.shape_16.setTransform(315.125,73.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgtBEQgRgOgBgYIAgAAQAAAMAJAHQAKAHANAAQAOAAAJgGQAJgGAAgKQAAgIgGgEQgEgEgIgDIgTgEQgPgCgOgFQgLgEgIgIQgIgJAAgRQAAgOAHgKQAIgLAOgGQANgGASAAQAaAAARAOQARAOAAAWIgdAAQgCgMgHgGQgJgGgNAAQgOAAgHAFQgJAHABAIQgBAHAGAEQAEADAHADIATAEQAQACANAEQAMAEAJAJQAIAKAAASQAAAOgIAMQgJALgOAGQgOAGgTAAQgcAAgRgOg");
	this.shape_17.setTransform(298.25,76.575);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgOAVQAHgCAEgGQADgGABgJIgRAAIAAgjIAiAAIAAAgQAAARgJALQgJAMgOADg");
	this.shape_18.setTransform(280,84.7);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AAdBgQgZAAgOgPQgPgOAAgaIAAhJIgbAAIAAgHIA0g4IAGAAIAAAkIAuAAIAAAbIguAAIAABGQAAAOAIAHQAIAIANAAIASAAIAAAdg");
	this.shape_19.setTransform(270.325,74.8);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgrBHQgSgKgLgUQgLgSAAgXQAAgWALgTQALgTASgKQASgLAXABQAWgBASALQAJAGAIAHIAEgUIAZAAIAACbIgaAAIgEgUQgHAIgJAFQgSALgWAAQgXAAgSgLgAgZgsQgMAGgHANQgGAKAAAPQAAAOAHANQAHAMALAHQAMAGAOAAQAPAAALgGQAMgHAHgMQAGgMAAgPQAAgPgGgKQgHgNgMgGQgMgIgOABQgOgBgMAIg");
	this.shape_20.setTransform(253.975,76.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgoBHQgTgKgKgTQgLgTAAgXQAAgWALgTQAKgSATgLQATgLAVAAQAXAAATALQATALAKATQAKATAAAVIgBALIiAAAQABAJAEAIQAHANALAGQALAHAOAAQAPAAALgHQAMgHAGgKIAhAAQgKAYgUAOQgUAOgbAAQgWAAgSgLgAgZguQgLAHgHAMQgDAHgCAIIBhAAQgCgJgEgIQgHgLgLgGQgLgHgOAAQgNAAgMAHg");
	this.shape_21.setTransform(235.35,76.575);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgqBHQgUgKgKgTQgLgSAAgYQAAgWALgTQAKgSAUgLQATgLAXAAQAXAAAUALQATALALASQALAUAAAVQAAAXgLATQgLATgTAKQgTALgYAAQgXAAgTgLgAgagsQgMAGgGAMQgHAMAAAOQAAAPAHAMQAHANALAFQANAHANAAQAPAAALgHQAMgFAHgNQAGgMAAgPQAAgOgGgMQgHgMgMgGQgLgHgPAAQgOAAgMAHg");
	this.shape_22.setTransform(209.475,76.575);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AAdBgQgZAAgOgPQgOgOAAgaIAAhJIgcAAIAAgHIA0g4IAGAAIAAAkIAvAAIAAAbIgvAAIAABGQAAAOAIAHQAIAIAOAAIARAAIAAAdg");
	this.shape_23.setTransform(193.975,74.8);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgtBEQgRgOgBgYIAgAAQAAAMAJAHQAKAHANAAQAPAAAHgGQAKgGgBgKQAAgIgEgEQgFgEgIgDIgTgEQgPgCgOgFQgLgDgIgJQgIgJAAgRQAAgOAIgKQAHgLAOgGQAOgGARAAQAbAAAQAOQARANAAAXIgdAAQgCgMgHgGQgJgGgNAAQgNAAgIAFQgJAGAAAJQABAHAEAEQAGAEAGACIASAEQARACANAEQAMAEAJAJQAIAKAAASQAAAOgIAMQgJALgOAGQgOAGgTAAQgcAAgRgOg");
	this.shape_24.setTransform(174.15,76.575);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgoBHQgTgKgLgTQgKgTAAgXQAAgWAKgTQAMgSASgLQATgLAVAAQAXAAATALQASAKALAUQAKATAAAVIgBALIiBAAQACAJAEAIQAHANALAGQALAHAOAAQAPAAALgHQAMgHAGgKIAhAAQgKAYgUAOQgUAOgbAAQgWAAgSgLgAgZguQgMAHgGAMQgEAHgBAIIBhAAQgCgJgEgIQgGgLgMgGQgLgHgOAAQgOAAgLAHg");
	this.shape_25.setTransform(157.55,76.575);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgnBHQgSgKgMgUQgKgSAAgXQAAgWAKgTQAMgTASgKQATgLAWABQATgBARAIQAQAIALANQALANAEARIggAAQgFgMgNgJQgMgIgQAAQgOAAgLAHQgLAHgHAMQgGANAAAMQAAAOAGANQAIANALAFQALAHANAAQAPAAANgIQAMgIAGgOIAgAAQgEASgLAOQgLANgQAHQgRAIgTAAQgWAAgTgLg");
	this.shape_26.setTransform(139.475,76.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgrBHQgSgKgLgUQgLgSAAgXQAAgWALgTQALgTASgKQASgLAXABQAWgBASALQAJAGAIAHIAEgUIAZAAIAACbIgaAAIgEgUQgHAIgJAFQgSALgWAAQgXAAgSgLgAgZgsQgMAGgHANQgGAKAAAPQAAAPAGAMQAHALAMAIQALAGAPAAQAPAAALgGQAMgIAHgLQAGgNAAgOQAAgNgGgMQgHgNgMgGQgMgIgOABQgOgBgMAIg");
	this.shape_27.setTransform(119.675,76.6);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgPBqIAAjTIAfAAIAADTg");
	this.shape_28.setTransform(106.35,73.8);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AhSBsIAAjTIAWAAIAGAWQAIgJAKgGQATgLATAAQAYAAASALQAUAMAJARQAKATAAAXQAAAYgKARQgJASgUALQgSALgYAAQgUAAgSgLQgIgEgGgGIAABJgAgahGQgMAGgHAMQgHANAAAOQAAAOAHAMQAHAMAMAHQALAGAPAAQAOAAAMgGQAMgHAGgMQAHgLAAgPQAAgOgHgNQgGgMgMgGQgNgHgNAAQgOAAgMAHg");
	this.shape_29.setTransform(93.1,79.175);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgoBHQgTgLgKgSQgLgTAAgXQAAgWALgTQAKgSATgLQATgLAVAAQAXAAATALQATALAKATQAKASAAAWIgBALIiBAAQACAKAEAHQAGANAMAGQALAHAOAAQAPAAALgHQANgHAFgKIAhAAQgJAYgVAOQgUAOgbAAQgVAAgTgLgAgZguQgMAHgGAMQgDAGgCAJIBhAAQgCgJgEgIQgHgMgLgFQgLgHgOAAQgNAAgMAHg");
	this.shape_30.setTransform(66.225,76.575);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgsBOIAAibIAXAAIAFAWQAIgKAIgFQAMgHATAAIAOAAIAAAdIgRAAQgOAAgIAFQgJAGgEAKQgEAJgBAMIAABUg");
	this.shape_31.setTransform(52.775,76.575);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgqBHQgUgKgLgTQgKgSAAgYQAAgWAKgTQALgSAUgLQATgLAXAAQAXAAAUALQAVAMAJARQALATAAAWQAAAYgLASQgLATgTAKQgUALgXAAQgXAAgTgLgAgZgsQgMAGgHAMQgHANAAANQAAAOAHANQAIANALAFQAMAHANAAQAOAAANgHQALgFAHgNQAHgMgBgPQABgOgHgMQgHgMgLgGQgMgHgPAAQgOAAgLAHg");
	this.shape_32.setTransform(36.55,76.575);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("ABTBQIAAhbQAAgTgIgKQgIgLgOAAQgKAAgJAGQgIAGgFAKQgFALAAAKIAABYIgeAAIAAhbQAAgSgJgLQgIgLgPAAQgJAAgJAGQgJAGgEAKQgFAJAAAMIAABYIggAAIAAibIAXAAIAEAUQAJgLALgGQAOgHAPAAQAPAAAOAIQAKAHAHANIABAAQAJgOANgHQAOgHAPAAQAQAAANAIQANAHAGAOQAHAOAAARIAABjg");
	this.shape_33.setTransform(13.425,76.4);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AAnBqIAAhYQAAgUgJgLQgKgMgRAAQgLAAgKAGQgIAGgHALQgFAKAAALIAABXIggAAIAAjTIAgAAIAABKQAHgIAKgGQAOgIASAAQATAAANAIQAOAIAHAPQAHAPAAAUIAABdg");
	this.shape_34.setTransform(459.825,42.475);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AAdBgQgZAAgOgPQgPgOAAgZIAAhKIgbAAIAAgGIA0g5IAGAAIAAAkIAvAAIAAAbIgvAAIAABGQAAAPAIAHQAIAHAOAAIARAAIAAAdg");
	this.shape_35.setTransform(444.325,43.45);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgPBrIAAibIAfAAIAACbgAgPhKIAAggIAfAAIAAAgg");
	this.shape_36.setTransform(434.8,42.375);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AAoBOIgohgIgoBgIgaAAIg0ibIAhAAIAjBqIAthoIAKAAIAuBpIAjhrIAhAAIg1Cbg");
	this.shape_37.setTransform(418.625,45.25);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgsBIQgTgKgMgTQgLgTAAgYQAAgXALgTQAMgTATgLQAUgKAYAAQAZAAAUAKQATALAMATQALASAAAXIgBAOIh4AAIADAKQAFAKAHAEQAJAFAKAAQALAAAIgEQAIgEAFgIIAzAAQgIAagXAQQgWAPgeAAQgYAAgUgLgAgTglQgIAGgEAJIgDAIIBEAAIgDgLQgFgHgIgFQgIgFgKABQgLAAgIAEg");
	this.shape_38.setTransform(390.775,45.25);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgxBFQgSgPgBgaIAzAAQAAAJAFAFQAGAEAGAAQAIAAAFgDQAEgEABgGQAAgGgEgDQgEgDgGgCIgPgDQgOgBgOgGQgMgEgIgJQgIgLAAgQQAAgQAJgLQAJgMAPgGQAOgGAUAAQAeAAASAOQARANABAZIgyAAQABgIgFgEQgGgEgGAAQgHAAgEADQgFAEABAFQAAAGADACIAJAFIAQACQAPADANAFQAMADAIAJQAIAKAAAUQABAPgJAMQgIALgQAIQgPAGgWAAQgfAAgSgOg");
	this.shape_39.setTransform(373.6,45.25);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgyBOIAAibIAlAAIAIASQAFgHAIgEQANgHAQAAIAOAAIAAAwIgVAAQgJAAgHADQgFADgEAHQgDAGAAAIIAABQg");
	this.shape_40.setTransform(360.55,45.225);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgnBIQgSgKgKgQQgJgRAAgVIAAhYIA1AAIAABYQAAALAHAIQAFAHALAAQAMAAAFgHQAHgHAAgMIAAhYIA1AAIAABYQAAAXgJAPQgKAQgRAKQgSAJgXAAQgWAAgRgJg");
	this.shape_41.setTransform(344.575,45.5);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgtBIQgVgKgKgTQgLgSAAgZQAAgYALgSQALgTAUgLQAVgKAYAAQAaAAAUAKQAUALALATQALASAAAYQAAAZgLASQgKATgVAKQgUALgaAAQgYAAgVgLgAgRgeQgIAEgFAIQgEAKAAAIQAAAJAEAJQAFAJAIAFQAJAEAIAAQALAAAIgEQAHgGAFgIQAFgHgBgLQABgJgFgJQgEgIgJgEQgIgFgKAAQgJAAgIAFg");
	this.shape_42.setTransform(325.8,45.25);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AgrBIQgUgLgKgSQgMgTAAgYQAAgWAMgUQAKgSAUgLQAVgLAYAAQAWAAASAJQASAJALAPQALAQADAUIg0AAQgCgKgJgGQgJgGgLAAQgKAAgHAEQgIAFgEAIQgEAJAAAJQAAALAEAIQAEAIAIAFQAIAEAJAAQALAAAJgGQAJgHADgKIA0AAQgDAUgMAQQgKAQgTAJQgTAJgVAAQgYAAgVgLg");
	this.shape_43.setTransform(307.025,45.275);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AAYBQIAAhWQAAgOgGgHQgFgIgLABQgGAAgHAEQgGADgDAHQgDAHAAAIIAABVIg2AAIAAibIAnAAIAGAQQAGgIAJgFQAPgIARABQATgBAOAJQAPAIAHAPQAIAOAAAVIAABdg");
	this.shape_44.setTransform(288.475,45);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AgtBIQgUgKgLgTQgLgSAAgZQAAgYALgSQALgTAUgLQAUgKAZAAQAaAAATAKQAVALAMATQALASgBAYQABAZgLASQgMATgUAKQgUALgaAAQgZAAgUgLgAgRgeQgHAEgGAIQgFAJAAAJQAAALAFAHQAGAJAHAFQAJAEAIAAQAKAAAIgEQAJgFAEgJQAEgJAAgJQAAgIgEgKQgEgIgJgEQgIgFgKAAQgKAAgHAFg");
	this.shape_45.setTransform(269.45,45.25);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("Ag1BcQgZgNgOgYQgOgaAAgdQAAgcAOgZQAOgYAZgPQAZgNAeAAQAbAAAXALQAWALAOATQAOATAFAaIg5AAQgGgQgMgJQgNgJgRAAQgNgBgMAHQgLAHgHANQgGAOAAANQAAAPAGANQAHAMALAIQAMAHANAAQASgBANgJQAMgMAFgQIA5AAQgDAagPAVQgOATgXAMQgXALgbAAQgfAAgYgOg");
	this.shape_46.setTransform(248.45,42.95);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("Ag1BcQgYgNgPgYQgOgaAAgdQAAgcAOgZQAOgYAZgPQAZgNAeAAQAbAAAXALQAWALAOATQAOATAEAaIg4AAQgGgQgMgJQgNgJgQAAQgPgBgKAHQgMAGgGAOQgHAOAAANQAAAPAHANQAGAOAMAGQALAHAOAAQARgBANgJQAMgLAFgRIA5AAQgEAagOAVQgOATgXAMQgXALgbAAQgeAAgZgOg");
	this.shape_47.setTransform(219.4,42.95);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AgoBHQgTgLgLgSQgKgSAAgYQAAgXAKgRQALgUATgKQASgLAWAAQAYAAATALQARAMALASQAKATAAAVIgBAKIiAAAQABAKAEAIQAHAMALAHQALAGAOAAQAPAAAMgGQALgGAHgLIAgAAQgKAXgUAPQgUANgbAAQgWAAgSgKgAgZguQgLAHgHAMQgDAHgCAIIBhAAQgBgKgFgHQgGgMgMgGQgLgFgOgBQgOAAgLAHg");
	this.shape_48.setTransform(191.55,45.25);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AAnBqIAAhYQAAgUgJgLQgKgMgRAAQgLAAgKAGQgIAGgHALQgFAKAAALIAABXIggAAIAAjTIAgAAIAABKQAHgIAKgGQAOgIASAAQATAAANAIQAOAIAHAPQAHAPAAAUIAABdg");
	this.shape_49.setTransform(173.175,42.475);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AAdBgQgZAAgOgPQgPgOAAgZIAAhKIgbAAIAAgGIA0g5IAGAAIAAAkIAvAAIAAAbIgvAAIAABGQAAAPAIAHQAIAHAOAAIARAAIAAAdg");
	this.shape_50.setTransform(157.675,43.45);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AhHBqIAAgcIANAAQAKAAAIgCQAHgDAFgHQAHgMADgIIAEgHIhEiQIAjAAIAxBuIAuhuIAjAAIhJCeQgJAVgIALQgJALgMAFQgKAFgRAAg");
	this.shape_51.setTransform(137.5,48.075);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFFFF").s().p("AgqBHQgUgKgKgTQgLgSAAgYQAAgXALgSQAKgSAUgLQATgLAXAAQAXAAAUALQATALALASQALAUAAAVQAAAWgLAUQgLATgTAKQgTAKgYAAQgXAAgTgKgAgagtQgLAHgHAMQgHAMAAAOQAAAPAHALQAHANALAGQAMAHAOAAQAPAAALgHQAMgGAHgNQAGgLAAgPQAAgOgGgMQgIgMgLgHQgMgGgOAAQgNAAgNAGg");
	this.shape_52.setTransform(119.975,45.25);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AgiCHIAAgcIAJAAQAOAAAHgIQAGgIAAgNIAAibIAgAAIAACeQAAAZgPAPQgPAOgZAAgAAChmIAAggIAhAAIAAAgg");
	this.shape_53.setTransform(104.725,45.225);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFFF").s().p("AAnBQIAAhXQAAgVgKgLQgIgMgTAAQgKAAgKAGQgIAGgHALQgFAKAAAMIAABWIggAAIAAibIAXAAIAFAVQAIgLAMgGQAPgIARAAQATAAAOAIQAOAKAGAOQAIAPAAATIAABdg");
	this.shape_54.setTransform(93.2,45.075);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AgoBHQgSgKgLgTQgLgSAAgYQAAgXALgRQALgUASgKQATgLAVAAQAYAAASALQATAMAKASQAKASAAAWIgBAKIiBAAQACAKAEAIQAGAMAMAHQALAGAOAAQAPAAALgGQAMgGAGgLIAhAAQgJAXgVAPQgVANgaAAQgVAAgTgKgAgZguQgMAHgGAMQgDAGgCAJIBhAAQgBgKgFgHQgHgMgLgGQgLgFgOgBQgOAAgLAHg");
	this.shape_55.setTransform(74.675,45.25);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFFFF").s().p("AgrBhQgTgKgKgTQgKgSAAgYQAAgXAKgSQAKgSATgLQASgLAYAAQAVAAASALQAHAEAHAGIAAhJIAfAAIAADTIgYAAIgFgUQgHAIgJAFQgSAKgVAAQgYAAgSgKgAgZgTQgLAHgHAMQgHALAAAPQAAAQAHALQAGAMAMAGQANAIANgBQAPABAMgIQAMgGAGgNQAHgLAAgPQAAgPgHgLQgGgLgNgIQgLgGgPAAQgOAAgMAGg");
	this.shape_56.setTransform(47.75,42.65);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("AAnBQIAAhXQAAgUgJgMQgKgMgRAAQgLAAgKAGQgJAGgGALQgFALAAALIAABWIggAAIAAibIAXAAIAFAWQAJgMALgGQAOgIASAAQATAAANAIQAPAKAHAOQAHAPAAATIAABdg");
	this.shape_57.setTransform(29.175,45.075);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AgsBHQgSgKgKgTQgLgSAAgYQAAgXALgRQALgUARgKQAUgLAWAAQAVAAASALQAKAGAIAIIAEgVIAZAAIAACbIgaAAIgEgUQgHAHgKAGQgSAKgVAAQgWAAgUgKgAgZgtQgNAJgGAKQgHANAAANQABAPAGALQAIANALAGQANAIAMgBQAOABANgIQAMgGAGgMQAHgLAAgQQAAgOgHgMQgGgLgMgIQgMgGgPAAQgNAAgMAGg");
	this.shape_58.setTransform(9.15,45.25);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AAdBgQgZAAgOgOQgOgPAAgZIAAhKIgcAAIAAgGIA1g5IAFAAIAAAkIAvAAIAAAbIguAAIAABGQgBAPAIAHQAHAIAPgBIASAAIAAAdg");
	this.shape_59.setTransform(423.3,12.1);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AAnBqIAAhYQAAgUgJgLQgKgLgRAAQgLAAgKAGQgJAGgFAKQgGAIAAANIAABXIggAAIAAjTIAgAAIAABKQAHgIAKgGQAOgIASAAQARAAAPAIQAOAIAHAQQAHANAAAVIAABdg");
	this.shape_60.setTransform(408.6,11.125);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AgvBfQgUgOgGgaIAgAAQAEANAMAHQAMAHAPAAQAWAAAMgOQAOgMAAgYIAAgIQgHAGgHAEQgRALgWAAQgWAAgRgKQgSgLgJgRQgKgQAAgXQAAgWAKgRQAJgRASgKQARgLAWAAQAWAAARALQAKAFAIAJIAEgVIAWAAIAACGQAAAZgJASQgKASgRAKQgSAJgYABQgcAAgVgPgAgXhKQgLAGgHALQgGAMAAANQAAAOAGAMQAHAKALAGQALAHANgBQAOABALgHQALgGAHgKQAGgMAAgOQAAgNgGgMQgHgKgLgIQgLgFgOAAQgNgBgLAHg");
	this.shape_61.setTransform(388.925,16.75);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFFFF").s().p("AgPBrIAAibIAfAAIAACbgAgQhJIAAghIAhAAIAAAhg");
	this.shape_62.setTransform(375.9,11.025);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AgPBqIAAjTIAfAAIAADTg");
	this.shape_63.setTransform(368.2,11.125);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AgWBsIAAh/IgeAAIAAgaIAeAAIAAgNQAAgRAFgLQAGgLALgFQAJgFASgBIAaAAIAAAaIgTAAQgJgBgGADQgHADgCAGQgDAGAAAJIAAALIAuAAIAAAaIgsAAIAAB/g");
	this.shape_64.setTransform(358.675,10.85);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("AA/BlIgSgsIhaAAIgRAsIgkAAIBSjJIAfAAIBUDJgAgjAdIBGAAIgjhXg");
	this.shape_65.setTransform(336.35,11.6);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFFFF").s().p("Ag8BlIAAjJIB2AAIAAAeIhVAAIAAA3IBOAAIAAAbIhOAAIAAA7IBYAAIAAAeg");
	this.shape_66.setTransform(318.65,11.6);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AgmBgQgRgHgKgPQgJgPAAgUIAiAAQAAAKAFAJQAGAHAJAEQAIAEANABQALAAAJgEQAJgEAFgGQAFgIAAgJQAAgKgGgGQgGgFgJgEIgYgHQgUgFgOgFQgMgDgKgMQgKgLAAgVQAAgRAJgNQAJgMAQgIQAQgHAVAAQAVAAAPAIQAQAHAIAOQAJANAAATIghAAQAAgOgLgJQgJgIgQAAQgQAAgLAHQgKAIAAAMQAAAJAGAGQAGAGAJADIAYAHQAXAFALAFQAOAFAJALQAKAMAAAUQAAATgJAOQgKANgRAIQgRAHgVAAQgXAAgQgIg");
	this.shape_67.setTransform(301.375,11.6);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAVQAHgKAJgFQANgHASAAIAOAAIAAAdIgRAAQgNAAgJAGQgJAFgEAKQgEAJgBAMIAABUg");
	this.shape_68.setTransform(281.575,13.875);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("AglBHQgQgJgJgPQgIgQAAgVIAAhZIAgAAIAABWQAAAUAKALQALAMARAAQASAAALgMQAKgLAAgUIAAhWIAgAAIAABZQAAAVgJAQQgJAQgQAIQgQAJgVAAQgUAAgRgJg");
	this.shape_69.setTransform(265.725,14.125);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AgrBHQgSgKgLgTQgLgSAAgYQAAgWALgTQALgTASgKQAUgLAXAAQAXAAAUALQAUAKAKATQALATAAAWQAAAYgLASQgKATgUAKQgTALgYAAQgXAAgUgLgAgagsQgMAGgGAMQgHAMAAAOQAAAOAHANQAGAMAMAGQAMAHAOAAQAPAAAMgHQALgGAHgMQAGgMABgPQgBgPgGgLQgHgMgLgGQgNgHgOAAQgNAAgNAHg");
	this.shape_70.setTransform(247.1,13.925);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AhGBqIAAgcIAMAAQAMAAAGgCQAHgDAEgHQAFgHAHgNIADgHIhEiQIAiAAIAyBuIAuhuIAjAAIhICeQgKAVgIALQgJAMgMAEQgKAFgSAAg");
	this.shape_71.setTransform(229.6,16.75);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAWQAIgLAJgFQANgHARAAIAOAAIAAAdIgRAAQgNAAgJAGQgJAFgEAKQgEAJgBAMIAABUg");
	this.shape_72.setTransform(210.475,13.875);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("AgqBHQgTgKgLgTQgLgSAAgYQAAgWALgTQAMgTASgKQATgLAXAAQAYAAATALQAUAKAKATQALATAAAWQAAAYgLASQgKATgUAKQgSALgZAAQgXAAgTgLgAgZgsQgMAGgHAMQgHAMAAAOQAAAOAHANQAHAMAMAGQALAHAOAAQAPAAAMgHQAMgGAGgMQAHgMAAgPQAAgPgHgLQgGgMgMgGQgNgHgOAAQgNAAgMAHg");
	this.shape_73.setTransform(194.25,13.925);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFFFF").s().p("AgXBsIAAh/IgdAAIAAgaIAdAAIAAgNQAAgQAGgMQAFgKALgGQAKgFASgBIAaAAIAAAaIgTAAQgJgBgGADQgGADgDAGQgDAHAAAIIAAALIAuAAIAAAaIgtAAIAAB/g");
	this.shape_74.setTransform(179.525,10.85);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AhHBqIAAgcIANAAQAMAAAGgCQAHgDAEgHQAEgEAIgQIADgHIhEiQIAjAAIAxBuIAuhuIAjAAIhICeQgKAVgIALQgKAMgKAEQgLAFgRAAg");
	this.shape_75.setTransform(158.725,16.75);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFFFF").s().p("AgPBqIAAjTIAfAAIAADTg");
	this.shape_76.setTransform(146.3,11.125);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAWQAHgLAJgFQANgHASAAIAOAAIAAAdIgSAAQgMAAgKAGQgIAFgEAKQgFAKAAALIAABUg");
	this.shape_77.setTransform(137.775,13.875);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFFFF").s().p("AgrBHQgSgKgLgUQgLgSAAgXQAAgWALgTQAKgSATgLQASgLAXAAQAWAAASALQAJAFAIAIIAEgUIAZAAIAACaIgaAAIgEgTQgHAHgJAFQgSAMgWAAQgXAAgSgLgAgZgtQgLAHgIAMQgGALAAAPQAAAPAGALQAHALAMAIQAMAHANAAQAOAAANgGQAMgIAGgMQAHgMAAgOQAAgOgHgMQgGgLgMgIQgMgGgPAAQgNAAgMAGg");
	this.shape_78.setTransform(120.375,13.95);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("AgoBHQgTgLgKgSQgLgTAAgXQAAgWALgTQAKgRATgMQATgLAVAAQAZAAARALQATALAKATQAKASAAAWIgBAKIiAAAQABAKAEAIQAHANALAGQAMAHANAAQAOAAAMgHQAMgGAGgMIAhAAQgJAZgVAOQgUAOgbAAQgWAAgSgLgAgZguQgMAGgGANQgDAGgCAIIBhAAQgCgJgEgIQgHgLgLgGQgLgGgOAAQgOAAgLAHg");
	this.shape_79.setTransform(101.725,13.925);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AgoBHQgTgLgKgSQgLgTAAgXQAAgWALgTQAKgSATgLQATgLAVAAQAYAAASALQASALALATQAKATAAAVIgBAKIiBAAQACAKAEAIQAHANALAGQALAHAOAAQANAAANgHQAMgGAGgMIAhAAQgKAZgUAOQgUAOgbAAQgWAAgSgLgAgZguQgLAGgHANQgEAGgBAIIBhAAQgCgJgEgIQgHgLgLgGQgLgGgOAAQgOAAgLAHg");
	this.shape_80.setTransform(76.225,13.925);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AgNBOIhCibIAiAAIAuBzIAuhzIAiAAIhCCbg");
	this.shape_81.setTransform(59.05,13.925);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFFFF").s().p("AgPBrIAAibIAfAAIAACbgAgQhJIAAghIAhAAIAAAhg");
	this.shape_82.setTransform(46.825,11.025);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAWQAIgLAJgFQANgHARAAIAOAAIAAAdIgRAAQgNAAgJAGQgJAFgEAKQgEAJgBAMIAABUg");
	this.shape_83.setTransform(38.275,13.875);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFFFF").s().p("AgsBOIAAiaIAXAAIAFAVQAHgKAJgFQANgHASAAIAOAAIAAAdIgRAAQgNAAgJAGQgJAFgEAKQgEAJgBAMIAABUg");
	this.shape_84.setTransform(26.875,13.875);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AA+BlIgRgsIhaAAIgSAsIgjAAIBSjJIAfAAIBUDJgAgjAdIBFAAIgihXg");
	this.shape_85.setTransform(9.9,11.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,467,116.1);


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

}).prototype = getMCSymbolPrototype(lib.HEAD, new cjs.Rectangle(0,0,234.4,64.3), null);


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

}).prototype = getMCSymbolPrototype(lib.CTA, new cjs.Rectangle(-77.1,-14.2,139.1,25.6), null);


(lib.BODY = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.BODYai("synched",0);
	this.instance.setTransform(129.4,32.2,0.5,0.5,0,0,0,293.6,285.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BODY, new cjs.Rectangle(-17.4,-110.4,233.5,58.10000000000001), null);


// stage content:
(lib.SEADisplaycca728x90 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [70];
	// timeline functions:
	this.frame_70 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(70).call(this.frame_70).wait(1));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#171717").ss(1,1,1).p("Eg4ygG8MBxlAAAIAAN5MhxlAAAg");
	this.shape.setTransform(364,45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(71));

	// CTA
	this.instance = new lib.CTA();
	this.instance.setTransform(643.7,27.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30).to({_off:false},0).to({scaleX:1.15,scaleY:1.15,x:643.65,y:27.35},3).to({scaleX:1,scaleY:1,x:643.7,y:27.1},4,cjs.Ease.quadOut).wait(34));

	// BODY
	this.instance_1 = new lib.BODY();
	this.instance_1.setTransform(399.8,160.5,1,1,0,0,0,129.4,32.1);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({_off:false},0).to({x:439.8,alpha:1},12,cjs.Ease.quadOut).wait(45));

	// HEAD
	this.instance_2 = new lib.HEAD();
	this.instance_2.setTransform(110,91.9,1,1,0,0,0,120,76.9);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({x:150,alpha:1},12,cjs.Ease.quadOut).wait(58));

	// LOGO
	this.instance_3 = new lib.LOGOai("synched",0);
	this.instance_3.setTransform(649.25,67.55,0.5,0.5,0,0,0,162.5,31.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(71));

	// BKGD
	this.instance_4 = new lib.BKGD();
	this.instance_4.setTransform(364,45,2.4267,0.15,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(71));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(354,44.5,374.5,46);
// library properties:
lib.properties = {
	id: '2F49D00C20C940BA9B927F9153DA0B39',
	width: 728,
	height: 90,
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