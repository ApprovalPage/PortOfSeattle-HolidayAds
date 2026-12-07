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
	this.shape.graphics.f("#4EBF27").s().p("AAzB8Igyh1IgyB1IhFAAIhQj3IBbAAIAjCFIA8iEIAYAAIA+CFIAkiGIBZAAIhPD3g");
	this.shape.setTransform(666.55,23);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("AhHBzQgfgRgRgeQgSgeAAgmQAAglASgfQARgeAfgRQAhgRAmAAQAnAAAgARQAhASARAdQARAdAAAmIgBAVIjBAAQACAJAEAHQAHAPANAJQANAHARAAQARAAANgGQANgHAHgMIBSAAQgNAqgkAYQgjAYgwABQgmAAghgSgAgeg7QgNAIgHAPIgFAMIBuAAQgCgIgEgHQgHgOgNgHQgMgGgRAAQgRgBgNAIg");
	this.shape_1.setTransform(633.5,23);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("AAnCAIAAiKQAAgVgJgMQgJgMgSAAQgLAAgJAGQgJAFgGAMQgFAJgBAOIAACJIhVAAIAAj3IA+AAIAJAYQAKgMAPgIQAWgMAdAAQAdAAAXANQAXAOAMAXQANAYAAAfIAACWg");
	this.shape_2.setTransform(604.9,22.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("AhTCZQgjgZgJgsIBRAAQAEANAOAGQANAIARAAQAYAAAQgPQAOgPAAgYIAAgHIgIAEQgcARggAAQgkAAgcgQQgcgQgQgcQgQgcAAgkQAAgiAQgdQAQgdAcgQQAcgQAkAAQAgAAAcARQALAHAJAIIAJgYIA8AAIAADaQAAAngRAdQgPAdgfAQQggAQgoAAQgzAAgigZgAgZhmQgMAHgHANQgIANAAAQQAAAQAIAOQAHANAMAHQANAGAPAAQARAAANgGQALgHAJgNQAGgNABgRQgBgQgGgNQgJgNgLgHQgOgIgQAAQgPAAgNAIg");
	this.shape_3.setTransform(566.05,27.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4EBF27").s().p("AAnCAIAAiKQgBgVgIgMQgJgMgSAAQgLAAgKAGQgIAGgGALQgFALAAANIAACIIhWAAIAAj3IA9AAIAJAYQALgMAPgIQAWgMAdAAQAeAAAWANQAYAOAMAXQAMAYAAAfIAACWg");
	this.shape_4.setTransform(537.55,22.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#4EBF27").s().p("AgqCxIAAj3IBVAAIAAD3gAgphoIAAhIIBUAAIAABIg");
	this.shape_5.setTransform(516.775,17.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4EBF27").s().p("AAmCpIAAiLQABgWgKgLQgJgLgSAAQgKAAgJAFQgKAGgGALQgEAJAAAOIAACKIhWAAIAAlRIBWAAIAABpIAOgKQAXgOAaAAQAdAAAXAOQAVANAMAZQANAYAAAgIAACUg");
	this.shape_6.setTransform(496.3,18.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4EBF27").s().p("AAlCgQgoAAgYgXQgXgYAAgoIAAheIgtAAIAAgUIBth2IASAAIAABJIA/AAIAABBIg9AAIAABPQAAANAIAHQAIAIAOAAIAgAAIAABKg");
	this.shape_7.setTransform(471.6,19.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#4EBF27").s().p("AhGBzQghgRgQgeQgSgfAAglQAAgkASggQARgdAggSQAggRAmAAQAnAAAhARQAgASARAdQARAeAAAlQAAAJgCAMIi/AAQABAJAEAHQAHAPANAJQANAHARAAQARAAANgGQANgHAIgMIBRAAQgNAqgkAYQgjAYgwABQgmAAgggSgAgeg7QgNAIgHAPIgEAMIBtAAQgCgIgEgHQgHgOgNgHQgMgGgRAAQgRgBgNAIg");
	this.shape_8.setTransform(448.275,23);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#4EBF27").s().p("ABrCAIAAiRQAAgUgIgJQgHgKgPAAQgLAAgIAFQgIAGgEALQgEAJgBANIAACMIhSAAIAAiRQAAgTgIgKQgIgKgNAAQgKAAgJAFQgIAHgFAKQgEALAAAMIAACLIhWAAIAAj3IA9AAIAKAZQALgMAPgJQAVgMAaAAQAaAAAVAMQAPAKAKAPQAMgPASgKQAXgMAZAAQAbAAAVAMQAVANAKAXQALAYAAAbIAACcg");
	this.shape_9.setTransform(412.85,22.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4EBF27").s().p("AhIB0QgggQgSgfQgSgfAAgmQAAglASgfQASgeAggRQAggRAoAAQApAAAgARQAgAQASAfQASAfAAAlQAAAmgSAfQgSAeggARQggAQgpABQgogBgggQgAgcgxQgNAIgHANQgHAMAAAQQAAARAHAMQAHAOANAHQANAIAPgBQARABAMgIQANgHAHgOQAHgNAAgQQAAgQgHgMQgHgNgNgIQgNgIgQABQgPgBgNAIg");
	this.shape_10.setTransform(376.825,23);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#4EBF27").s().p("AhQBtQgcgXgCgpIBSAAQAAANAJAIQAJAHAKAAQALAAAJgFQAIgHgBgJQAAgJgFgFQgFgEgLgCQgFgDgTgDQgagEgSgHQgTgHgMgPQgOgPAAgdQAAgaAOgRQAOgSAXgKQAagKAeAAQAvABAdAWQAcAXABAkIhPAAQAAgKgHgIQgIgGgLAAQgKAAgJAFQgGAGgBAJQABAIAGAEQAFAEAKADQAMAEAMABQAeAGAQAFQASAGANAPQAOAQAAAeQAAAYgOAUQgNATgaALQgZALghAAQgygBgegXg");
	this.shape_11.setTransform(350.35,23);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#4EBF27").s().p("AgnB4IAAhKIBOAAIAABKgAgngtIAAhKIBOAAIAABKg");
	this.shape_12.setTransform(324.2,23.35);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#4EBF27").s().p("AhUCZQgigZgKgsIBRAAQAFANAOAGQAOAIAQAAQAYAAAPgPQAPgPAAgYIAAgIIgIAFQgbARghAAQgjAAgdgQQgbgPgRgdQgQgcAAgkQAAgiAQgdQARgdAbgQQAdgQAjAAQAhAAAbARQALAHAJAIIAJgYIA8AAIAADaQAAAngQAdQgRAegeAPQggAQgoAAQgyAAgkgZgAgYhmQgNAHgHANQgIANABAQQgBAQAIAOQAHANANAHQAMAGAPAAQARAAAMgGQAMgHAJgNQAGgNAAgRQAAgQgGgNQgJgNgMgHQgMgIgRAAQgOAAgNAIg");
	this.shape_13.setTransform(302.6,27.575);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#4EBF27").s().p("AAnCAIAAiKQAAgVgKgMQgIgMgSAAQgLAAgKAGQgJAGgFALQgFALgBANIAACIIhVAAIAAj3IA+AAIAJAYQAKgMAPgIQAWgMAdAAQAdAAAXANQAXAOAMAXQANAYAAAfIAACWg");
	this.shape_14.setTransform(274.125,22.575);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#4EBF27").s().p("AgqCxIAAj3IBVAAIAAD3gAgphoIAAhIIBUAAIAABIg");
	this.shape_15.setTransform(253.325,17.7);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#4EBF27").s().p("AhNCcQgegQgQgfQgQgdAAgnQAAgoAQgcQAQgfAegQQAdgRAmAAQAgAAAdARIAFAEIAAhmIBUAAIAAFQIhAAAIgIgVQgIAHgJAGQgdARggAAQgmAAgdgRgAgagKQgNAIgIAMQgHANAAASQAAAQAHAOQAJAPAMAGQAPAJAOgBQAPABAPgJQAMgHAIgOQAIgNAAgRQAAgRgIgOQgHgNgNgHQgOgJgQABQgOgBgPAJg");
	this.shape_16.setTransform(230.925,18.95);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#4EBF27").s().p("AhRB8IAAj2IA8AAIANAcQAJgMAMgHQATgKAbAAIAXAAIAABMIgiAAQgPAAgJAGQgLAEgFALQgEAJgBAOIAAB/g");
	this.shape_17.setTransform(208.675,22.95);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#4EBF27").s().p("AhOBzQgdgQgQgfQgRgeAAgmQAAgmARgeQAQgeAdgQQAegRAlAAQAjAAAbARQAJAFAHAGIAJgUIBBAAIAAD2IhCAAIgJgTIgPALQgcARgiAAQglAAgegRgAgagyQgNAGgIAOQgHAOAAAQQAAAQAHAOQAJAPAMAGQAOAJAPgBQAQABANgJQANgGAIgPQAIgNAAgRQAAgQgIgOQgIgOgNgGQgNgJgQABQgPgBgOAJg");
	this.shape_18.setTransform(182.225,23.05);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#4EBF27").s().p("AhIB0QgggQgSgfQgSgfAAgmQAAglASgfQASgeAggRQAggRAoAAQApAAAgARQAgAQASAfQASAfAAAlQAAAmgSAfQgSAeggARQggAQgpABQgogBgggQgAgcgxQgOAIgGANQgHAMAAAQQAAARAHAMQAGANAOAIQANAIAPgBQARABAMgIQANgHAHgOQAHgNAAgQQAAgQgHgMQgHgNgNgIQgNgIgQABQgQgBgMAIg");
	this.shape_19.setTransform(152.775,23);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#4EBF27").s().p("AgyCcQgJgGgJgHIgHAVIhAAAIAAlQIBUAAIAABnIAFgEQAcgRAhAAQAmAAAdARQAeAPAQAfQAQAcAAAoQAAAogQAcQgQAfgeAQQgdARgmAAQggAAgdgRgAgggKQgMAHgJANQgHAOAAARQAAAQAHAOQAJAPAMAGQAOAJAQgBQAOABAPgJQAMgHAIgOQAIgNAAgRQAAgSgIgNQgIgMgMgIQgPgIgOAAQgPAAgPAIg");
	this.shape_20.setTransform(123.375,18.95);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#4EBF27").s().p("AAzB8Igyh1IgyB1IhFAAIhQj3IBbAAIAjCFIA8iEIAYAAIA+CFIAkiGIBZAAIhPD3g");
	this.shape_21.setTransform(79.3,23);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#4EBF27").s().p("AhIB0QgggRgSgeQgSgfAAgmQAAglASgfQASgeAggRQAggRAoAAQApAAAgARQAgARASAeQASAfAAAlQAAAmgSAfQgSAeggARQggAQgpABQgogBgggQgAgcgxQgOAJgGAMQgHAMAAAQQAAARAHAMQAGANAOAIQANAIAPgBQAQABANgIQANgHAHgOQAHgNAAgQQAAgQgHgMQgHgNgNgIQgNgIgQABQgPgBgNAIg");
	this.shape_22.setTransform(45.875,23);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#4EBF27").s().p("ABIChIiDixIAACxIhVAAIAAlBIBMAAICACtIAAitIBVAAIAAFBg");
	this.shape_23.setTransform(14.475,19.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,686.5,45.4);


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
	this.shape.graphics.f("#14431F").s().p("AgvBJIAAiRIBeAAIAAAiIg2AAIAAAXIAwAAIAAAeIgwAAIAAAZIA3AAIAAAhg");
	this.shape.setTransform(234.2,25.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#14431F").s().p("AgeBHQgOgHgGgLQgIgLAAgPIArAAQAAAFACADQACAEAEACQAEABADAAIAIgBQAEgCACgDQACgDAAgEQAAgEgDgDQgDgDgFgCIgOgEQgPgEgIgDQgKgEgHgJQgGgHAAgQQAAgPAGgJQAHgLANgFQAMgGARABQAPgBAOAGQANAGAFAKQAHAKAAAPIgpAAQAAgHgDgDQgEgEgGAAQgGAAgEAEQgEACAAAGQAAAEADADQAEADAFACIANADQAPAFAJADQAKAEAHAJQAHAIAAAPQAAAQgHAKQgIAMgNAFQgMAFgTABQgRgBgNgFg");
	this.shape_1.setTransform(221.525,25.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#14431F").s().p("AARBJIgVgtIgRAAIAAAtIgoAAIAAiRIBAAAQAPAAANAHQANAGAGANQAIALgBAQQAAAOgHAKQgFAJgKAGIAbA1gAgVgCIASAAQAGAAADgCQAGgDABgDQADgEAAgFQAAgFgDgEQgBgEgGgDQgDgCgGAAIgSAAg");
	this.shape_2.setTransform(208.55,25.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#14431F").s().p("AghBDQgOgHgIgOQgIgNAAgTIAAhYIApAAIAABYQAAAHADAFQACAFAGAEQAFADAGAAQAHAAAFgDQAEgDAEgGQADgFAAgHIAAhYIAqAAIAABYQAAATgJANQgJAOgNAHQgOAIgUAAQgSAAgPgIg");
	this.shape_3.setTransform(193.35,25.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#14431F").s().p("AgpBDQgTgKgKgRQgKgSAAgWQAAgVAKgSQAKgRATgKQARgJAYAAQAZAAARAJQATAKAKARQAKASAAAVQAAAXgKARQgKARgTAKQgRAKgZAAQgYAAgRgKgAgTgiQgJAGgFAJQgFALAAAIQAAAKAFAKQAFAJAJAGQAKAEAJABQAKgBAKgEQAJgGAFgJQAFgIAAgMQAAgKgFgJQgFgJgJgGQgKgEgKAAQgJAAgKAEg");
	this.shape_4.setTransform(176.975,25.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#14431F").s().p("AgmBDQgSgLgKgRQgKgRAAgWQAAgVAKgRQAKgRASgKQASgKAVAAQASAAASAIQAPAGALAPQALAOACATIgoAAQgEgMgKgGQgJgIgMABQgIAAgJAEQgJAGgEAJQgEAJAAAKQAAAMAEAIQAEAKAJAFQAJAEAIABQANAAAJgIQAKgIADgLIApAAQgDASgKAPQgKAOgQAJQgSAHgTABQgVgBgSgJg");
	this.shape_5.setTransform(160.05,25.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#14431F").s().p("AAhBJIg8hRIAABRIgmAAIAAiRIAjAAIA5BOIAAhOIAnAAIAACRg");
	this.shape_6.setTransform(143.8,25.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#14431F").s().p("AgpBDQgTgKgKgRQgKgRAAgXQAAgVAKgSQAKgRATgKQASgJAXAAQAZAAARAJQATAKAKARQAKASAAAVQAAAWgKASQgKARgTAKQgRAKgZAAQgXAAgSgKgAgTgiQgJAGgFAJQgEAKAAAJQAAAMAEAIQAFAKAJAFQAJAEAKABQAKgBAKgEQAJgGAFgJQAFgIAAgMQAAgKgFgJQgFgJgJgGQgKgEgKAAQgKAAgJAEg");
	this.shape_7.setTransform(127.125,25.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#14431F").s().p("AgmBDQgSgLgKgRQgKgSAAgVQAAgUAKgSQAKgRASgKQASgKAVAAQASAAASAIQAPAHAMAOQAKAPACASIgoAAQgEgMgKgGQgJgIgMABQgIAAgJAEQgJAGgEAJQgEAJgBAKQABAMAEAIQAEAJAJAGQAJAEAIABQANAAAJgIQAKgHADgMIApAAQgCASgLAPQgLAOgQAJQgRAHgTABQgVgBgSgJg");
	this.shape_8.setTransform(110.2,25.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#14431F").s().p("AgmBDQgSgKgKgSQgKgSAAgVQAAgUAKgSQAKgSASgJQASgKAVAAQATAAARAIQAPAHALAOQALAOADATIgpAAQgFgMgIgGQgKgIgLABQgJAAgJAEQgIAGgFAJQgFAJAAAKQAAAMAFAIQAFAKAIAFQAJAEAJABQAMAAAJgIQAJgHAEgMIApAAQgDASgKAPQgKAOgRAJQgRAHgTABQgVgBgSgJg");
	this.shape_9.setTransform(89.275,25.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#14431F").s().p("AgTBJIAAhtIgpAAIAAgkIB5AAIAAAkIgpAAIAABtg");
	this.shape_10.setTransform(70.675,25.35);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#14431F").s().p("AgUBJIAAiRIApAAIAACRg");
	this.shape_11.setTransform(60.85,25.35);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#14431F").s().p("AgeBHQgNgGgIgMQgHgLAAgPIAqAAQAAAEADAEQABAEAEACQAEABAEAAIAIgBQADgBADgEQACgCAAgFQAAgEgDgDQgEgEgFgBIglgLQgJgFgHgIQgHgIAAgPQAAgOAHgKQAIgLALgFQAOgGAQABQAPgBAOAGQANAGAFAKQAHAKAAAPIgpAAQAAgGgEgEQgDgEgGAAQgGAAgEAEQgEACAAAGQAAAEADADQADADAFACIAOADQARAFAHADQAJAEAIAJQAHAJAAAOQAAAPgHALQgIAMgNAFQgNAFgSABQgRgBgNgFg");
	this.shape_12.setTransform(50.975,25.35);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#14431F").s().p("AgUBJIAAiRIApAAIAACRg");
	this.shape_13.setTransform(41.05,25.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#14431F").s().p("AgRBJIg6iRIAvAAIAcBYIAdhYIAvAAIg5CRg");
	this.shape_14.setTransform(30.025,25.35);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#C5FB50").s().p("AwiDvQhiAAhHhGQhGhGAAhjIAAAAQAAhiBGhGQBHhGBiAAMAhFAAAQBiAABHBGQBGBGAABiIAAAAQAABjhGBGQhHBGhiAAg");
	this.shape_15.setTransform(129.775,23.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,259.6,47.8);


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
	this.shape.graphics.f("#FFFFFF").s().p("AgPARIAAghIAfAAIAAAhg");
	this.shape.setTransform(209.425,79.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAdBmIgvhCIgRAAIAABCIgfAAIAAjLIAfAAIAABxIASAAIAqg7IAkAAIg1BHIA7BOg");
	this.shape_1.setTransform(199.375,71.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgqBMIAAiWIAWAAIAEAVQAHgJAJgGQAMgGASAAIANAAIAAAcIgRAAQgLAAgKAFQgIAFgEAJQgEAKgBALIAABSg");
	this.shape_2.setTransform(186.025,73.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgpBFQgSgLgLgSQgKgSAAgWQAAgWAKgSQALgSASgKQASgKAXAAQAYAAASAKQASAKALASQAKATAAAVQAAAWgKASQgLASgSALQgTAKgXAAQgWAAgTgKgAgYgrQgMAGgGAMQgHALAAAOQAAAOAHAMQAGALAMAHQAMAGAMAAQAOAAAMgGQALgHAHgLQAGgMAAgOQAAgNgGgMQgHgMgLgGQgLgGgPAAQgNAAgLAGg");
	this.shape_3.setTransform(170.325,73.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAnBLIgnhdIgnBdIgZAAIgxiVIAfAAIAiBmIArhkIAJAAIAtBlIAihnIAfAAIgyCVg");
	this.shape_4.setTransform(149.5,73.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgpBeQgTgKgKgSQgJgSAAgXQAAgXAJgQQAKgTATgJQAQgLAYAAQAVAAAQALQAIADAGAGIAAhGIAeAAIAADMIgXAAIgFgUQgHAIgJAFQgRAKgUAAQgXAAgRgKgAgXgSQgMAHgGALQgHALAAAOQAAAPAHALQAGAMAMAGQAKAGANABQAPgBAMgGQAMgHAFgLQAHgLAAgPQAAgOgHgLQgGgLgMgHQgMgHgNABQgNgBgLAHg");
	this.shape_5.setTransform(120.85,71.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAmBNIAAhTQAAgUgJgMQgJgLgRAAQgLAAgJAGQgJAHgFAJQgFAJgBAMIAABTIgfAAIAAiWIAXAAIAFAWQAHgLAMgGQAPgIAQAAQASAAANAIQANAHAIAPQAHAOAAAUIAABZg");
	this.shape_6.setTransform(102.875,73.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgqBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQAKgSASgLQASgKAWAAQAVAAASAKQAJAGAHAIIAEgUIAYAAIAACVIgZAAIgDgTQgIAHgIAFQgRALgWAAQgWAAgSgKgAgYgrQgLAGgHAMQgHALAAAOQAAANAHANQAHALALAHQALAGAOAAQAOAAAMgGQALgGAGgMQAHgLgBgPQABgOgHgLQgGgLgLgHQgNgHgNAAQgOAAgLAHg");
	this.shape_7.setTransform(83.55,73.975);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgOAVQAIgCAEgHQADgGAAgIIgRAAIAAgiIAhAAIAAAgQAAAQgIALQgIALgPACg");
	this.shape_8.setTransform(63.975,81.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhEBmIAAgbIAMAAQAJABAIgDQAHgEAEgFQAFgHAGgNIAEgHIhCiLIAhAAIAwBrIAthrIAhAAIhGCZQgJAUgIALQgJALgKAFQgLAEgQAAg");
	this.shape_9.setTransform(54.1,76.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgqBFQgRgKgLgTQgKgSAAgWQAAgVAKgSQALgTARgKQATgKAVAAQAVAAARAKQAJAGAIAIIAEgUIAYAAIAACVIgZAAIgEgTQgHAHgJAFQgRALgVAAQgVAAgTgKgAgZgrQgKAHgIALQgFAMgBANQAAAOAHAMQAGALAMAHQALAGANAAQAPAAALgGQAMgGAGgMQAGgLAAgPQAAgNgGgMQgGgLgMgHQgMgHgOAAQgMAAgNAHg");
	this.shape_10.setTransform(35.5,73.975);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgOBmIAAjLIAdAAIAADLg");
	this.shape_11.setTransform(22.625,71.275);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AhPBoIAAjLIAVAAIAFAVQAIgJAKgGQAQgKAWAAQAXAAARAKQASAKAJASQAKATAAAWQAAAWgKARQgJASgSALQgTAKgVAAQgVAAgRgLQgHgEgGgGIAABHgAgahEQgLAHgHALQgGAMAAAOQAAANAGAMQAHALALAHQAMAGAOAAQAOAAALgGQALgGAHgMQAGgLAAgOQAAgOgGgMQgHgLgLgHQgMgHgNAAQgNAAgNAHg");
	this.shape_12.setTransform(9.825,76.475);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgOAUQAIgCAEgGQACgFAAgJIgQAAIAAgiIAhAAIAAAgQAAAPgJAMQgIALgOACg");
	this.shape_13.setTransform(612.825,51.55);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AhPBoIAAjLIAVAAIAGAUQAHgIAKgGQARgKAUAAQAWAAATAKQARAKAKATQAKARAAAXQAAAXgKARQgKARgRALQgTAKgWAAQgUAAgRgKQgIgEgGgGIAABGgAgahEQgMAHgGALQgGALAAAPQAAAPAGAKQAGAMAMAGQAMAHAOAAQANAAAMgHQAMgGAGgMQAGgKAAgPQAAgPgGgLQgGgLgMgHQgNgHgMAAQgOAAgMAHg");
	this.shape_14.setTransform(600.7,46.2);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgpBFQgSgLgLgRQgKgTAAgWQAAgWAKgRQALgTASgKQATgKAWAAQAXAAATAKQASAKALATQAKASAAAVQAAAWgKATQgLARgSALQgTAKgXAAQgWAAgTgKgAgZgrQgLAHgGALQgHALAAAOQAAAPAHALQAGALALAHQAMAGANAAQAPAAALgGQALgHAGgLQAHgLAAgPQAAgOgHgLQgGgLgLgHQgLgGgPAAQgNAAgMAGg");
	this.shape_15.setTransform(581.325,43.7);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAmBmIAAhUQAAgTgJgMQgJgLgRAAQgKAAgKAGQgKAHgFAJQgEAIgBAMIAABUIgfAAIAAjLIAfAAIAABHQAHgIAKgFQAPgIAPAAQASAAANAIQANAIAIAOQAHAPAAASIAABag");
	this.shape_16.setTransform(563.275,41.025);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgrBBQgRgNgBgXIAfAAQAAALAJAHQAIAGAOABQANgBAJgFQAIgFAAgKQAAgHgEgFQgFgEgHgCIgTgFQgOgCgOgEQgLgEgHgIQgIgJAAgQQAAgOAHgJQAJgLAMgFQANgGARAAQAaAAAQANQAQANAAAWIgdAAQAAgLgIgGQgIgGgNAAQgNAAgIAFQgHAGAAAIQAAAHAEADQAFAEAHADIASADQAUADAIADQAMAEAIAJQAIAIAAATQAAAOgIAKQgIALgNAGQgOAGgTAAQgbAAgQgOg");
	this.shape_17.setTransform(546.975,43.7);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgOAUQAIgCAEgGQACgFAAgJIgQAAIAAgiIAhAAIAAAgQAAAQgIALQgJALgOACg");
	this.shape_18.setTransform(529.375,51.55);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AAcBdQgYAAgOgPQgNgNAAgZIAAhHIgbAAIAAgGIAyg3IAGAAIAAAjIAtAAIAAAaIgsAAIAABEQgBAOAIAHQAHAHANAAIASAAIAAAcg");
	this.shape_19.setTransform(520,41.975);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgqBFQgRgKgLgTQgKgSAAgWQAAgVAKgSQALgTARgKQASgKAWAAQAUAAASAKQAJAGAIAIIAEgUIAYAAIAACVIgZAAIgEgTQgHAHgJAFQgRALgVAAQgWAAgSgKgAgZgrQgLAHgGALQgGALAAAOQAAAOAGAMQAHALALAHQALAGANAAQAPAAALgGQAMgGAGgMQAGgMABgOQgBgNgGgMQgGgLgMgHQgMgHgOAAQgMAAgNAHg");
	this.shape_20.setTransform(504.25,43.725);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgmBFQgSgKgLgSQgKgTAAgWQAAgVAKgSQALgSASgLQARgKAVAAQAXAAASAKQASAMAKARQAJASAAAVIAAAKIh9AAQACAKAEAHQAFAMAMAGQALAHANAAQAOAAALgHQALgFAHgMIAfAAQgJAYgUANQgTAOgaAAQgVAAgRgKgAgYgsQgMAHgFALQgEAGgBAIIBeAAQgCgIgEgIQgIgLgJgGQgLgGgOAAQgMABgMAGg");
	this.shape_21.setTransform(486.25,43.7);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgpBFQgTgLgKgRQgKgTAAgWQAAgWAKgRQAKgTATgKQATgKAWAAQAXAAASAKQASAKALATQALASAAAVQAAAXgLASQgKARgTALQgSAKgXAAQgWAAgTgKgAgZgrQgLAHgHALQgGALAAAOQAAAPAGALQAHAMALAGQAMAGANAAQAOAAALgGQALgGAHgMQAHgLAAgPQAAgOgHgLQgHgMgLgGQgLgGgOAAQgOAAgLAGg");
	this.shape_22.setTransform(461.275,43.7);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AAcBdQgYAAgOgPQgNgNAAgZIAAhHIgbAAIAAgGIAyg3IAGAAIAAAjIAtAAIAAAaIgtAAIAABEQAAANAIAIQAHAHANAAIARAAIAAAcg");
	this.shape_23.setTransform(446.3,41.975);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgrBBQgRgNgBgXIAeAAQABAMAJAGQAIAGAOABQANgBAJgFQAIgGAAgJQAAgHgEgFQgFgEgIgCIgSgFQgOgCgNgEQgMgDgHgJQgIgJAAgQQAAgNAHgKQAIgLANgFQANgGARAAQAZAAAQANQARANAAAWIgcAAQgBgLgIgGQgIgGgNAAQgOAAgHAFQgHAGAAAIQAAAGAEAEQAFAFAHACIARADQAUADAJADQAMAEAIAJQAIAJAAASQAAAOgIAKQgHALgPAGQgNAGgSAAQgcAAgQgOg");
	this.shape_24.setTransform(427.15,43.7);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgnBFQgRgKgLgSQgKgSAAgXQAAgWAKgRQALgSARgLQASgKAVAAQAYAAAQAKQASALAKASQAKATAAAUIgBAKIh8AAQACAKADAHQAHAMALAGQALAHANAAQAOAAALgHQAMgGAGgLIAfAAQgJAYgUANQgTAOgaAAQgVAAgSgKgAgYgsQgMAHgGALQgDAGgBAIIBdAAQgBgJgFgHQgGgKgLgHQgKgGgOAAQgNABgLAGg");
	this.shape_25.setTransform(411.15,43.7);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgmBFQgRgLgLgSQgKgSAAgWQAAgVAKgSQALgSARgLQATgKAWAAQASAAAPAHQAQAIALAMQALANAEARIgfAAQgFgMgMgJQgMgHgPAAQgNAAgLAGQgLAHgHALQgGAMAAANQAAAOAGAMQAHALALAHQALAGANAAQAPAAAMgIQALgHAGgOIAfAAQgEARgLANQgJANgSAIQgQAHgRAAQgWAAgTgKg");
	this.shape_26.setTransform(393.65,43.725);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgqBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQAKgSASgLQASgKAWAAQAVAAARAKQAKAGAHAIIAEgUIAYAAIAACVIgZAAIgDgTQgIAHgJAFQgQALgWAAQgWAAgSgKgAgYgrQgLAHgHALQgHAMABANQgBANAHANQAHALALAHQALAGANAAQAPAAALgGQAMgGAGgMQAGgLABgPQgBgOgGgLQgGgLgMgHQgMgHgOAAQgMAAgMAHg");
	this.shape_27.setTransform(374.55,43.725);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgOBmIAAjLIAdAAIAADLg");
	this.shape_28.setTransform(361.7,41.025);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AhPBoIAAjLIAVAAIAGAUQAHgHAKgHQARgKAUAAQAXAAARAKQARAKALATQAKASAAAWQAAAWgKASQgKASgSAKQgRAKgXAAQgUAAgRgKQgIgFgGgFIAABGgAgahEQgLAHgHALQgGALAAAPQAAAPAGAKQAHAMALAGQALAHAPAAQANAAAMgHQALgGAGgMQAHgKAAgPQAAgPgHgLQgFgLgMgHQgNgHgMAAQgOAAgMAHg");
	this.shape_29.setTransform(348.925,46.2);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgnBFQgSgLgKgRQgKgTAAgWQAAgVAKgSQAKgSASgLQASgKAVAAQAXAAASAKQARALAKASQAKATAAAUIgBAKIh8AAQABAKAFAHQAGAMALAGQALAHANAAQAOAAALgHQAMgGAGgLIAfAAQgIAXgVAOQgTAOgaAAQgVAAgSgKgAgYgsQgLAGgGAMQgEAGgCAIIBfAAQgDgJgEgHQgFgKgMgHQgJgGgPAAQgNABgLAGg");
	this.shape_30.setTransform(322.975,43.7);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAEAVQAIgKAIgFQANgHARABIANAAIAAAcIgQAAQgMgBgKAGQgIAFgEAKQgEAJAAALIAABRg");
	this.shape_31.setTransform(309.975,43.7);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgpBFQgTgLgKgRQgKgTAAgWQAAgVAKgSQAKgTATgKQASgKAXAAQAXAAASAKQASAKALATQALASAAAVQAAAXgLASQgKARgTALQgSAKgXAAQgWAAgTgKgAgZgrQgLAHgHALQgGALAAAOQAAAPAGALQAHAMALAGQAMAGANAAQAOAAALgGQAMgGAGgMQAHgNAAgNQAAgMgHgNQgHgLgLgHQgLgGgOAAQgOAAgLAGg");
	this.shape_32.setTransform(294.325,43.7);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("ABRBNIAAhYQAAgRgIgLQgHgKgPAAQgLAAgHAGQgJAGgEAJQgEAKgBALIAABUIgdAAIAAhYQAAgSgIgKQgIgKgOAAQgKAAgIAGQgHAFgGAKQgEAKAAALIAABUIgfAAIAAiVIAWAAIAFATQAIgJALgHQANgHAPAAQAPAAAMAHQAKAHAHANIABgBQAIgMANgHQANgHAPAAQAQAAAMAHQAMAHAHAOQAGANAAARIAABfg");
	this.shape_33.setTransform(271.975,43.525);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AAmBmIAAhUQAAgTgJgMQgKgLgRAAQgKAAgJAGQgKAHgFAJQgEAIgBAMIAABUIgfAAIAAjLIAfAAIAABHQAHgIAKgFQAPgIAPAAQARAAAOAIQANAIAIAOQAHAPAAASIAABag");
	this.shape_34.setTransform(242.925,41.025);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AAcBdQgYAAgOgPQgNgNAAgZIAAhHIgbAAIAAgGIAyg3IAGAAIAAAjIAtAAIAAAaIgtAAIAABEQAAANAIAIQAHAHANAAIASAAIAAAcg");
	this.shape_35.setTransform(227.95,41.975);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgPBnIAAiVIAeAAIAACVgAgPhHIAAgfIAfAAIAAAfg");
	this.shape_36.setTransform(218.75,40.925);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AAoBLIgohdIgmBdIgZAAIgziVIAhAAIAhBmIAshkIAJAAIAsBlIAihnIAgAAIgzCVg");
	this.shape_37.setTransform(203.1,43.725);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgqBGQgUgLgKgSQgLgSAAgXQAAgWALgTQALgSATgKQAUgKAWAAQAYAAATAKQAUAKAKASQALASAAAWIgBANIh0AAQABAFACAFQAEAJAIAFQAJAFAJAAQAKAAAIgFQAIgDAFgIIAxAAQgIAZgWAPQgVAPgdAAQgXAAgTgKgAgSgjQgIAEgEAKIgDAHIBDAAQgCgGgCgEQgFgIgHgEQgIgEgKAAQgLAAgHAFg");
	this.shape_38.setTransform(176.225,43.725);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgwBCQgRgOgBgZIAxAAQAAAIAGAFQAFAEAGAAQAGAAAGgDQAFgEAAgGQAAgFgEgDQgEgDgFgBIgPgDQgMgCgOgFQgMgEgHgJQgIgJAAgSQAAgPAIgLQAIgLAPgGQAPgFASAAQAdAAARANQARAOABAWIgwAAQAAgHgFgEQgFgEgGAAQgHAAgEAEQgEADAAAFQAAAFAEADQADADAGABIAOADQATAEAJADQALADAIAJQAIALAAARQAAAOgIANQgIALgQAHQgQAGgTAAQgeAAgSgOg");
	this.shape_39.setTransform(159.675,43.725);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgxBLIAAiVIAlAAIAHARQAFgHAIgEQALgHARABIAOAAIAAAuIgVAAQgJgBgGAEQgEADgFAGQgDAGAAAJIAABMg");
	this.shape_40.setTransform(147.05,43.7);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgmBFQgQgIgKgRQgKgPABgWIAAhUIAzAAIAABUQAAAMAGAGQAGAHAKAAQALAAAFgHQAHgGAAgMIAAhUIA0AAIAABUQAAAWgKAPQgJAQgRAJQgRAJgWAAQgVAAgRgJg");
	this.shape_41.setTransform(131.65,43.975);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgrBGQgUgKgLgTQgKgRgBgYQABgXAKgSQALgRAUgLQATgKAYAAQAaAAATAKQATAKALASQAKATAAAWQAAAXgKASQgLATgTAKQgUAKgZAAQgXAAgUgKgAgQgeQgHAEgGAJQgEAIAAAJQAAAKAEAIQAFAIAIAEQAIAFAIAAQAKAAAIgFQAIgEAEgIQAEgHAAgLQAAgKgEgHQgFgJgHgEQgHgEgLAAQgKAAgGAEg");
	this.shape_42.setTransform(113.5,43.725);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AgpBFQgTgJgLgTQgLgSAAgXQAAgWALgTQALgSATgKQASgKAZAAQAWAAARAIQARAKALANQALAQACATIgyAAQgCgJgJgGQgJgGgKAAQgJAAgHAEQgIAEgEAJQgEAIAAAJQAAALAEAHQAEAIAIAEQAGAEAKAAQALAAAIgFQAJgHADgKIAyAAQgDAVgLAPQgLAOgSAKQgSAIgUAAQgYAAgTgLg");
	this.shape_43.setTransform(95.375,43.75);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AAXBOIAAhUQAAgMgFgIQgGgHgKAAQgGAAgGADQgGAEgDAHQgDAGAAAIIAABTIg0AAIAAiWIAlAAIAGAPQAGgIAJgFQAPgHAPAAQATAAANAIQAOAIAHAPQAIAOAAATIAABbg");
	this.shape_44.setTransform(77.475,43.475);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AgsBGQgSgKgMgTQgKgSAAgXQAAgXAKgSQAMgSASgKQAUgKAYAAQAaAAASAKQAUALAKARQAMATAAAWQAAAYgMARQgKATgUAKQgTAKgZAAQgXAAgVgKgAgRgeQgGAEgFAJQgFAIAAAJQAAAKAFAIQAEAIAHAEQAIAFAJAAQAKAAAHgFQAJgEADgIQAFgIAAgKQAAgJgFgIQgDgIgJgFQgHgEgKAAQgKAAgHAEg");
	this.shape_45.setTransform(59.1,43.725);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("AgzBZQgYgNgOgXQgNgXAAgeQAAgcANgXQAOgYAYgNQAYgNAdAAQAaAAAWAKQAWALANASQAOATAEAZIg3AAQgGgQgMgJQgMgJgQAAQgMAAgMAHQgKAGgHANQgGAMAAAOQAAAPAGAMQAHANAKAGQAMAHAMAAQARAAAMgKQAMgKAFgRIA3AAQgEAbgNASQgNATgXAMQgVAKgbAAQgdAAgYgNg");
	this.shape_46.setTransform(38.825,41.475);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AgzBZQgYgNgOgXQgNgXAAgeQAAgcANgXQAOgYAYgNQAXgNAeAAQAaAAAWAKQAWALANASQAOATAEAZIg3AAQgGgQgMgJQgMgJgQAAQgNAAgLAHQgKAGgHANQgHALAAAPQAAAQAHALQAHANAKAGQALAHANAAQARAAAMgKQAMgKAFgRIA3AAQgEAcgNARQgOATgWAMQgWAKgaAAQgdAAgYgNg");
	this.shape_47.setTransform(10.8,41.475);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AgnBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQAKgSASgLQASgKAVAAQAXAAASAKQASAMAJARQAKASAAAVIgBAKIh8AAQACAKADAIQAHAKALAHQAMAHAMAAQAOAAAMgHQAJgFAIgMIAfAAQgIAYgUANQgUAOgaAAQgVAAgSgKgAgYgsQgLAGgHAMQgDAGgBAIIBdAAQgBgIgFgIQgGgLgLgGQgKgGgOAAQgMAAgMAHg");
	this.shape_48.setTransform(606.8,13.45);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AAmBmIAAhUQAAgTgJgMQgKgLgRAAQgKAAgJAGQgKAHgFAJQgEAIgBAMIAABUIgfAAIAAjLIAfAAIAABGQAHgHAKgFQAPgIAPAAQARAAAOAIQANAIAIAOQAHAPAAASIAABag");
	this.shape_49.setTransform(589.075,10.775);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AAcBdQgYAAgOgPQgNgNAAgZIAAhHIgbAAIAAgGIAyg3IAGAAIAAAjIAtAAIAAAaIgtAAIAABEQAAANAIAIQAHAHANAAIARAAIAAAcg");
	this.shape_50.setTransform(574.1,11.725);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AhEBnIAAgbIAMAAQALAAAGgDQAGgDAGgGQAGgKAEgKIAEgHIhCiLIAiAAIAvBqIAthqIAhAAIhFCZQgLAVgGAKQgKALgKAEQgLAGgQAAg");
	this.shape_51.setTransform(554.6,16.2);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFFFF").s().p("AgpBFQgSgKgLgTQgKgRAAgXQAAgVAKgTQALgSASgKQATgKAWAAQAXAAATAKQASALALARQAKATAAAVQAAAXgKARQgLATgSAKQgTAKgXAAQgWAAgTgKgAgZgrQgLAHgGALQgHALAAAOQAAAPAHALQAGALALAHQAMAGANAAQAPAAALgGQALgHAGgLQAHgLAAgPQAAgOgHgLQgGgLgLgHQgLgGgPAAQgNAAgMAGg");
	this.shape_52.setTransform(537.675,13.45);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AghCDIAAgcIAJAAQANAAAIgHQAFgIAAgNIAAiVIAgAAIAACYQAAAYgPAPQgQAOgXAAgAAChiIAAggIAgAAIAAAgg");
	this.shape_53.setTransform(522.95,13.425);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFFF").s().p("AAmBNIAAhTQAAgUgJgMQgJgLgRAAQgLAAgJAGQgJAGgFAKQgFAKgBALIAABTIgfAAIAAiVIAXAAIAFAVQAIgLALgGQAOgIARAAQARAAAOAIQANAIAIAPQAHAPAAASIAABZg");
	this.shape_54.setTransform(511.825,13.275);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AgnBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQALgSARgLQATgKAVAAQAWAAASAKQASALAJASQAKASAAAVIgBAKIh8AAQACAKADAIQAIALAKAGQAMAHANAAQAOAAALgHQAKgFAHgMIAfAAQgJAYgTANQgUAOgZAAQgVAAgTgKgAgYgsQgKAGgIAMQgDAGgBAIIBdAAQgBgIgFgIQgHgLgJgGQgLgGgNAAQgNAAgMAHg");
	this.shape_55.setTransform(493.95,13.45);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFFFF").s().p("AgqBeQgRgKgKgTQgKgSAAgWQAAgWAKgSQAKgSARgKQASgKAWAAQAVAAASAKQAGAEAGAGIAAhGIAfAAIAADLIgYAAIgDgTQgIAIgIAFQgSAKgVAAQgWAAgSgKgAgYgSQgLAHgHALQgGALAAAOQAAAOAGAMQAHAMALAGQALAHAOAAQAPAAALgHQALgGAHgMQAGgNAAgNQAAgOgGgLQgHgLgLgHQgNgHgNAAQgNAAgMAHg");
	this.shape_56.setTransform(467.975,10.95);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("AAmBNIAAhTQAAgUgJgMQgKgLgRAAQgKAAgJAGQgKAHgFAJQgEAJgBAMIAABTIgfAAIAAiVIAWAAIAGAUQAHgKAMgGQAOgIARAAQARAAAOAIQAOAIAGAPQAIAOAAATIAABZg");
	this.shape_57.setTransform(450.025,13.275);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AgqBEQgRgJgLgTQgKgSAAgWQAAgVAKgSQALgTARgKQATgKAVAAQAUAAASAKQAKAGAHAIIAEgUIAYAAIAACVIgZAAIgEgTQgHAHgJAFQgRALgVAAQgWAAgSgLgAgZgrQgKAHgIALQgFAMAAANQgBAOAHAMQAGALAMAHQALAGANAAQAPAAALgGQAMgGAGgMQAGgLAAgPQAAgNgGgMQgGgLgMgHQgLgHgPAAQgMAAgNAHg");
	this.shape_58.setTransform(430.7,13.475);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AAcBdQgYAAgOgPQgOgOAAgYIAAhHIgaAAIAAgGIAyg3IAFAAIAAAjIAtAAIAAAaIgsAAIAABEQAAANAHAIQAIAHANAAIARAAIAAAcg");
	this.shape_59.setTransform(408.7,11.725);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AAmBmIAAhUQAAgTgJgMQgJgLgRAAQgLAAgJAGQgJAGgFAKQgFAJgBALIAABUIgfAAIAAjLIAfAAIAABHQAIgIAJgFQAPgIAPAAQASAAANAIQAOAIAHAOQAHAPAAASIAABag");
	this.shape_60.setTransform(394.475,10.775);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AgtBcQgTgPgGgYIAeAAQAFAMALAHQAMAHAOAAQAUAAANgNQANgMAAgXIAAgHQgGAGgHAEQgSAJgUAAQgUAAgSgJQgRgKgJgRQgKgQAAgVQAAgVAKgRQAJgRARgKQASgKAUAAQAVAAAQAKQALAGAHAJIAFgVIAUAAIAACBQAAAYgJARQgJATgRAIQgQAKgYAAQgcAAgTgOgAgXhHQgKAGgHALQgGAKAAAOQAAAOAGAKQAHAKAKAGQALAGANAAQANAAALgGQALgHAGgJQAGgLAAgNQAAgNgGgMQgGgLgLgGQgLgGgNAAQgNAAgLAHg");
	this.shape_61.setTransform(375.5,16.175);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFFFF").s().p("AgPBnIAAiVIAeAAIAACVgAgPhHIAAgfIAfAAIAAAfg");
	this.shape_62.setTransform(362.925,10.675);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AgOBmIAAjLIAdAAIAADLg");
	this.shape_63.setTransform(355.475,10.775);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AgWBpIAAh7IgcAAIAAgaIAcAAIAAgMQAAgQAGgLQAFgKALgGQAIgFASAAIAZAAIAAAYIgSAAQgJAAgGADQgFACgDAGQgDAGAAAJIAAAKIAsAAIAAAaIgrAAIAAB7g");
	this.shape_64.setTransform(346.275,10.5);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("AA9BiIgRgrIhXAAIgRArIgjAAIBQjDIAdAAIBSDDgAgiAcIBDAAIghhUg");
	this.shape_65.setTransform(324.725,11.225);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFFFF").s().p("Ag6BiIAAjDIByAAIAAAdIhSAAIAAA1IBKAAIAAAaIhKAAIAAA6IBUAAIAAAdg");
	this.shape_66.setTransform(307.65,11.225);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AglBdQgQgHgKgPQgIgOgBgUIAiAAQAAALAEAHQAGAIAJAEQAJAEALAAQAKAAAJgDQAJgEAFgHQAFgHAAgIQAAgKgGgGQgHgGgIgCIgXgHIgggKQgMgEgKgLQgJgLAAgTQAAgRAIgNQAKgNAOgGQAPgGAVAAQATAAAQAHQAQAIAIAMQAHANABASIghAAQABgOgLgIQgKgIgOAAQgPAAgLAHQgKAIAAALQAAAKAGAFQAFAFAJADIAXAHQAUAEAOAGQANAFAJALQAJALAAATQAAATgJANQgKAOgPAGQgOAHgXAAQgVAAgRgHg");
	this.shape_67.setTransform(290.95,11.225);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAEAVQAIgKAJgFQALgHASABIANAAIAAAcIgQAAQgMgBgJAGQgJAFgEAKQgEAJAAALIAABRg");
	this.shape_68.setTransform(271.825,13.45);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("AgjBFQgQgJgIgPQgJgPAAgVIAAhVIAfAAIAABTQAAASAKAMQALAMAQAAQARAAALgMQAKgMAAgSIAAhTIAfAAIAABVQAAAVgJAPQgIAPgQAJQgPAIgVAAQgTAAgQgIg");
	this.shape_69.setTransform(256.525,13.65);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AgpBFQgTgKgKgTQgKgSAAgWQAAgVAKgTQAKgRATgLQASgKAXAAQAXAAASAKQASAKALASQALAUAAAUQAAAWgLASQgLATgSAKQgSAKgXAAQgXAAgSgKgAgZgrQgLAHgHALQgGALAAAOQAAAPAGALQAHAMALAGQAMAGANAAQAOAAALgGQAMgGAGgMQAHgNAAgNQAAgMgHgNQgHgLgLgHQgLgGgOAAQgOAAgLAGg");
	this.shape_70.setTransform(238.575,13.45);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AhEBnIAAgbIAMAAQALAAAGgDQAGgDAFgGQAFgHAGgNIAEgHIhCiLIAhAAIAvBrIAthrIAiAAIhGCZQgJAUgIALQgJALgLAEQgKAGgRAAg");
	this.shape_71.setTransform(221.65,16.2);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAEAVQAHgJAJgGQAMgHARABIAOAAIAAAcIgRAAQgLgBgKAGQgIAFgEAKQgEAJgBALIAABRg");
	this.shape_72.setTransform(203.225,13.45);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("AgpBFQgSgKgLgTQgKgRAAgXQAAgVAKgTQALgSASgKQATgKAWAAQAXAAASAKQATALALARQAKATAAAVQAAAXgKARQgLATgSAKQgTAKgXAAQgWAAgTgKgAgZgrQgLAHgHALQgGANAAAMQAAANAGANQAHAMALAGQAMAGANAAQAPAAALgGQALgHAGgLQAHgLAAgPQAAgOgHgLQgGgLgLgHQgLgGgPAAQgNAAgMAGg");
	this.shape_73.setTransform(187.525,13.45);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFFFF").s().p("AgVBpIAAh7IgeAAIAAgaIAeAAIAAgMQAAgRAEgKQAFgKAMgGQAIgFASAAIAZAAIAAAYIgSAAQgJAAgGADQgFACgEAGQgCAGAAAJIAAAKIAtAAIAAAaIgsAAIAAB7g");
	this.shape_74.setTransform(173.3,10.5);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AhEBnIAAgbIAMAAQALAAAGgDQAGgDAFgGQAEgHAHgNIAEgHIhCiLIAhAAIAvBrIAthrIAiAAIhGCZQgJAUgIALQgIAKgMAFQgKAGgRAAg");
	this.shape_75.setTransform(153.25,16.2);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFFFF").s().p("AgOBmIAAjLIAdAAIAADLg");
	this.shape_76.setTransform(141.225,10.775);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAFAVQAHgKAJgFQALgHASABIANAAIAAAcIgQAAQgNgBgIAGQgJAFgEAKQgEAJAAALIAABRg");
	this.shape_77.setTransform(132.975,13.45);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFFFF").s().p("AgqBEQgRgJgLgTQgKgSAAgWQAAgVAKgSQALgTARgKQATgKAVAAQAUAAATAKQAJAGAHAIIAEgUIAYAAIAACVIgZAAIgEgTQgHAHgIAFQgTALgUAAQgWAAgSgLgAgYgrQgMAHgGALQgGALgBAOQABAOAGAMQAHALALAHQALAGAOAAQAOAAALgGQAMgGAGgMQAGgMAAgOQAAgNgGgMQgGgLgMgHQgLgHgOAAQgNAAgMAHg");
	this.shape_78.setTransform(116.2,13.475);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("AgnBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQAKgSASgLQATgKAUAAQAXAAASAKQASAMAJARQAKASAAAVIgBAKIh8AAQACAKAEAIQAFAKAMAHQAMAHAMAAQAPAAAKgHQAKgFAIgMIAfAAQgIAYgUANQgUAOgaAAQgUAAgTgKgAgYgsQgMAGgFAMQgEAGgBAIIBeAAQgCgIgFgIQgGgLgLgGQgKgGgOAAQgMAAgMAHg");
	this.shape_79.setTransform(98.2,13.45);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AgnBFQgSgLgKgSQgKgSAAgWQAAgVAKgSQAKgSASgLQATgKAUAAQAXAAASAKQASAMAJARQAKASAAAVIgBAKIh8AAQACAKAEAIQAHALAKAGQAMAHAMAAQAOAAAMgHQAJgFAIgMIAfAAQgIAYgUANQgUAOgaAAQgUAAgTgKgAgYgsQgKAGgHAMQgEAGgBAIIBeAAQgCgIgFgIQgGgLgLgGQgKgGgOAAQgMAAgMAHg");
	this.shape_80.setTransform(73.55,13.45);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AgNBLIhAiVIAiAAIAsBvIAthvIAfAAIg/CVg");
	this.shape_81.setTransform(57,13.475);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFFFF").s().p("AgOBnIAAiVIAdAAIAACVgAgPhHIAAgfIAfAAIAAAfg");
	this.shape_82.setTransform(45.2,10.675);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAEAVQAIgKAJgFQALgHASABIANAAIAAAcIgQAAQgMgBgJAGQgJAFgEAKQgEAJAAALIAABRg");
	this.shape_83.setTransform(36.925,13.45);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFFFF").s().p("AgqBLIAAiVIAWAAIAEAVQAIgKAIgFQANgHARABIANAAIAAAcIgQAAQgMgBgKAGQgIAFgEAKQgEAJAAALIAABRg");
	this.shape_84.setTransform(25.925,13.45);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AA8BiIgRgrIhWAAIgRArIgjAAIBQjDIAdAAIBRDDgAgiAcIBDAAIghhVg");
	this.shape_85.setTransform(9.55,11.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,614.6,87);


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

}).prototype = getMCSymbolPrototype(lib.HEAD, new cjs.Rectangle(0,0,343.3,22.7), null);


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

}).prototype = getMCSymbolPrototype(lib.CTA, new cjs.Rectangle(-77.1,-14.2,129.8,23.9), null);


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

}).prototype = getMCSymbolPrototype(lib.BODY, new cjs.Rectangle(-17.4,-110.4,307.29999999999995,43.5), null);


// stage content:
(lib.SEADisplayccb728x90 = function(mode,startPosition,loop,reversed) {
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
	this.instance.setTransform(479.7,47.25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30).to({_off:false},0).to({scaleX:1.15,scaleY:1.15,x:479.65,y:47.6},3).to({scaleX:1,scaleY:1,x:479.7,y:47.25},4,cjs.Ease.quadOut).wait(34));

	// BODY
	this.instance_1 = new lib.BODY();
	this.instance_1.setTransform(130.8,181.5,1,1,0,0,0,129.4,32.1);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({_off:false},0).to({x:170.8,alpha:1},12,cjs.Ease.quadOut).wait(45));

	// HEAD
	this.instance_2 = new lib.HEAD();
	this.instance_2.setTransform(104,88.9,1,1,0,0,0,120,76.9);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({x:144,alpha:1},12,cjs.Ease.quadOut).wait(58));

	// LOGO
	this.instance_3 = new lib.LOGOai("synched",0);
	this.instance_3.setTransform(651.25,47.45,0.5,0.5,0,0,0,162.5,31.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(71));

	// BKGD
	this.instance_4 = new lib.BKGD();
	this.instance_4.setTransform(364,45,2.4267,0.15,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(71));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(348,44.5,380.5,46);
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