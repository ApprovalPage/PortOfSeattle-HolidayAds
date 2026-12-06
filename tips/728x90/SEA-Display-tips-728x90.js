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


(lib.TIPSai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// TIPS_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C5FB50").s().p("AhpANIAXgVIAuAtIB3h2IAXAWIiOCNg");
	this.shape.setTransform(54.925,116.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#14431F").s().p("AhbCTQgXAAgQgQQgQgQAAgXIAAi2QAAgYAQgPQAQgRAXAAIC3AAQAWAAARARQAQAPAAAYIAAC2QAAAXgQAQQgRAQgWAAg");
	this.shape_1.setTransform(54.925,116.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C5FB50").s().p("AhpANIAXgVIAuAuIB3h3IAXAWIiOCNg");
	this.shape_2.setTransform(54.925,75.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#14431F").s().p("AhbCTQgXAAgQgQQgQgQAAgXIAAi3QAAgWAQgQQAQgRAXAAIC3AAQAWAAARARQAQAQAAAWIAAC3QAAAXgQAQQgRAQgWAAg");
	this.shape_3.setTransform(54.925,75.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C5FB50").s().p("AhpANIAXgVIAuAuIB3h3IAXAWIiOCNg");
	this.shape_4.setTransform(54.925,34.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#14431F").s().p("AhbCTQgXAAgQgQQgQgRAAgWIAAi3QAAgXAQgQQAQgQAXAAIC3AAQAWAAARAQQAQAQAAAXIAAC3QAAAWgQARQgRAQgWAAg");
	this.shape_5.setTransform(54.925,34.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#14431F").s().p("AgzBKIAAgZIAKAAQAHAAAFgBQAFgDADgEQADgEAEgKIABgCIguhiIAfAAIAdBHIAchHIAfAAIgwBqQgHANgHAMQgHAIgJAEQgJAEgMAAg");
	this.shape_6.setTransform(469.35,121.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#14431F").s().p("AgfBEQgMgHgIgOQgHgNAAgQQAAgRAHgLQAIgOAMgGQANgIAQAAQAOAAANAIIAGAEIAAgwIAcAAIAACSIgWAAIgDgMIgJAIQgNAHgOAAQgQAAgNgHgAgOgIQgIAFgDAFQgEAIAAAIQAAAJAEAHQAEAIAHADQAHAEAIABQAJgBAHgEQAHgEAEgHQAEgIAAgIQAAgJgEgHQgDgFgIgFQgHgEgJAAQgIAAgHAEg");
	this.shape_7.setTransform(455.925,117.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#14431F").s().p("AggAyQgMgHgHgOQgIgMABgRQgBgQAIgMQAHgOAMgGQAOgIAPAAQAPAAAMAIIAKAHIAEgMIAVAAIAABrIgWAAIgEgLQgEAEgFADQgMAHgPAAQgPAAgOgHgAgOgaQgHADgEAIQgEAHgBAIQABAJAEAHQADAHAIAEQAHAEAIABQAJgBAGgEQAHgDAFgIQADgGAAgKQAAgJgDgGQgFgIgHgDQgFgEgKAAQgJAAgGAEg");
	this.shape_8.setTransform(442,119.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgMAAgRQAAgPAIgNQAHgNANgHQAOgIAPAAQARAAAOAIQANAHAHANQAHAOAAAOIAAAIIhXAAQABAGADAEQAEAIAGADQAGAFAJAAQAJgBAHgDQAGgDAFgIIAdAAQgIATgOAJQgPAKgTAAQgPAAgOgHgAgPgcQgGADgEAIIgDAIIA6AAIgEgJQgDgHgIgEQgGgEgJAAQgIAAgHAFg");
	this.shape_9.setTransform(428.95,119.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgDQAIgFANAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAFAAAIIAAA4g");
	this.shape_10.setTransform(419.275,119.275);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#14431F").s().p("AggAvQgMgKgBgRIAcAAQAAAHAFAFQAGAEAGAAQAIgBAFgDQAFgDAAgGQAAgEgEgDQgCgCgFgCIgMgDQgNgCgGgCQgIgDgGgGQgGgHAAgMQAAgKAGgHQAFgHAKgFQALgEAMAAQAUAAALAKQAMAIABARIgbAAQgBgHgEgEQgFgDgHAAQgHAAgEADQgFADAAAFQAAAFADACQAEADAEAAIAfAHQAJADAFAGQAGAIAAAMQAAALgGAIQgGAIgKAEQgKAEgOAAQgVAAgLgKg");
	this.shape_11.setTransform(404.675,119.3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#14431F").s().p("AggAvQgMgKgBgRIAcAAQABAIAEAEQAGAEAGAAQAIgBAFgDQAFgDAAgGQAAgEgDgDQgDgDgFgBIgMgDQgNgCgGgCQgIgDgGgGQgGgHAAgMQAAgJAGgIQAGgIAKgEQAKgEAMAAQAUAAALAKQAMAIABARIgbAAQgBgHgEgEQgEgDgIAAQgHAAgEADQgFADAAAFQAAAFADACQAEADAEAAIAgAHQAIAEAFAFQAGAIAAAMQAAALgGAIQgFAIgLAEQgKAEgOAAQgVAAgLgKg");
	this.shape_12.setTransform(394.125,119.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#14431F").s().p("AggAyQgMgHgIgOQgHgNAAgQQAAgPAHgNQAIgOAMgGQANgIAQAAQAPAAAMAIIAKAHIADgMIAXAAIAABrIgXAAIgDgLIgKAHQgMAHgPAAQgQAAgNgHgAgOgaQgHAEgEAHQgEAGAAAJQAAAKAEAGQADAHAIAEQAIAEAHABQAIgBAIgEQAGgDAFgIQAEgHAAgJQAAgHgEgIQgFgIgGgDQgHgEgJAAQgJAAgGAEg");
	this.shape_13.setTransform(381.525,119.3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#14431F").s().p("Ag6BLIAAiSIAUAAIAEAMQAFgEAGgDQALgIAPAAQAQAAANAIQAMAGAIAOQAHAMAAARQAAAQgHAMQgIAOgMAHQgNAHgQAAQgPAAgLgHIgGgFIAAAwgAgQgsQgIAFgDAGQgEAGAAAKQAAAKAEAGQADAGAIAEQAHAEAJABQAHgBAIgEQAGgDAFgHQAEgHAAgJQAAgJgEgHQgFgHgGgEQgIgEgHAAQgJAAgHAEg");
	this.shape_14.setTransform(368.35,121.1);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#14431F").s().p("AgiBCQgOgKgEgSIAcAAQABAGAJAFQAHAEAIAAQANAAAIgIQAHgHABgPIAAgDIgHAEQgLAHgPAAQgRAAgLgHQgLgGgIgNQgGgLgBgQQABgPAGgMQAIgOALgFQANgIAPAAQANAAANAIQAGADAFAFIAEgMIAUAAIAABdQAAAQgIANQgGAOgNAGQgMAGgSAAQgVABgOgLgAgNgwQgHAFgEAGQgEAHAAAIQAAAJAEAHQAEAGAHADQAGAEAIAAQAIAAAHgEQAHgDAEgGQADgIABgIQgBgIgDgHQgEgGgHgFQgHgDgIAAQgHAAgHADg");
	this.shape_15.setTransform(349.3,121.25);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#14431F").s().p("AAWA4IAAg8QAAgNgFgGQgFgGgKAAQgHAAgFADQgGAEgCAFQgDAGAAAIIAAA7IgeAAIAAhrIAVAAIAEAMQAFgGAIgEQAKgFAMgBQANAAAJAHQAKAEAFAMQAGAKAAANIAABBg");
	this.shape_16.setTransform(336.475,119.15);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#14431F").s().p("AgOBMIAAhrIAcAAIAABrgAgOgwIAAgaIAdAAIAAAag");
	this.shape_17.setTransform(327.125,117.15);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#14431F").s().p("AgfBEQgMgHgIgOQgHgNAAgQQAAgRAHgLQAIgOAMgGQANgIAQAAQAOAAANAIIAGAEIAAgwIAcAAIAACSIgWAAIgDgMIgJAIQgNAHgOAAQgQAAgNgHgAgOgIQgIAFgDAFQgEAIAAAIQAAAJAEAHQAEAIAHADQAHAEAIABQAIgBAIgEQAHgEAEgHQAEgIAAgIQAAgIgEgIQgEgGgHgEQgHgEgJAAQgIAAgHAEg");
	this.shape_18.setTransform(316.975,117.5);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgDQAIgFANAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAFAAAIIAAA4g");
	this.shape_19.setTransform(307.175,119.275);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#14431F").s().p("AgfAyQgNgIgHgNQgIgMAAgRQAAgPAIgNQAHgOANgGQANgIAQAAQAOAAAMAIIAKAHIAEgMIAWAAIAABrIgXAAIgDgLQgFAEgFADQgMAHgOAAQgQAAgNgHgAgOgaQgGADgFAIQgEAIAAAHQAAAJAEAHQAEAHAHAEQAHAEAIABQAJgBAHgEQAHgDAEgIQAEgHAAgJQAAgHgEgIQgEgHgHgEQgGgEgKAAQgJAAgGAEg");
	this.shape_20.setTransform(295.125,119.3);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#14431F").s().p("AgeAyQgMgHgJgOQgIgMAAgRQAAgPAIgNQAJgOAMgGQAOgIAQAAQARAAAOAIQAOAGAHAOQAIANAAAPQAAARgIAMQgHANgOAIQgOAHgRAAQgQAAgOgHgAgPgaQgHAEgDAHQgEAGAAAJQAAAJAEAHQAEAHAHAEQAHAEAHAAQAJAAAHgEQAHgEAEgHQAEgIAAgIQAAgHgEgIQgEgHgHgEQgHgEgJAAQgHAAgIAEg");
	this.shape_21.setTransform(281.875,119.3);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#14431F").s().p("AgYBEQgFgDgEgEIgDALIgWAAIAAiSIAcAAIAAAwIAGgEQANgIAOAAQARAAAMAIQAMAGAIAOQAHAMAAAQQAAAQgHANQgIAOgMAHQgMAHgRAAQgOAAgNgHgAgQgIQgGADgFAHQgEAIAAAIQAAAJAEAHQAEAHAHAEQAIAEAIABQAHgBAIgEQAHgDAEgIQAEgHAAgJQAAgIgEgIQgEgGgHgEQgHgEgIAAQgKAAgGAEg");
	this.shape_22.setTransform(268.675,117.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#14431F").s().p("AgfBEQgMgHgIgOQgHgNAAgQQAAgRAHgLQAIgOAMgGQANgIAQAAQAOAAANAIIAGAEIAAgwIAcAAIAACSIgWAAIgDgMIgJAIQgNAHgOAAQgQAAgNgHgAgOgIQgIAFgDAFQgEAIAAAIQAAAJAEAHQAEAIAHADQAHAEAIABQAJgBAHgEQAHgEAEgHQAEgIAAgIQAAgJgEgHQgEgGgHgEQgHgEgJAAQgIAAgHAEg");
	this.shape_23.setTransform(249.425,117.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#14431F").s().p("AAWA4IAAg8QABgMgGgHQgFgGgKAAQgHAAgFADQgEADgEAGQgDAGgBAIIAAA7IgcAAIAAhrIAUAAIAEAMQAGgGAHgEQAKgFAMgBQANAAAJAHQAKAFAGALQAEAJAAAOIAABBg");
	this.shape_24.setTransform(236.45,119.15);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#14431F").s().p("AgfAyQgNgIgHgNQgIgMAAgRQAAgPAIgNQAHgOANgGQANgIAQAAQAOAAAMAIIAKAHIAEgMIAWAAIAABrIgXAAIgDgLQgFAEgFADQgMAHgOAAQgQAAgNgHgAgOgaQgGADgFAIQgEAIAAAHQAAAJAEAHQAEAHAHAEQAHAEAIABQAJgBAHgEQAHgDAEgIQAEgHAAgJQAAgHgEgIQgEgHgHgEQgGgEgKAAQgJAAgGAEg");
	this.shape_25.setTransform(222.575,119.3);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#14431F").s().p("Ag9BGIAAiLIA0AAQAVAAAQAJQARAJAIAQQAJAQAAATQAAAUgJAQQgIAQgRAJQgQAJgVAAgAgeArIATAAQAMgBAKgFQAKgFAFgKQAGgJAAgNQAAgLgGgKQgFgKgKgFQgJgFgNAAIgTAAg");
	this.shape_26.setTransform(204.3,117.7);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#14431F").s().p("AgOBGIAAiLIAdAAIAACLg");
	this.shape_27.setTransform(193.425,117.7);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgDQAIgFANAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAEAAAJIAAA4g");
	this.shape_28.setTransform(182.725,119.275);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#14431F").s().p("AgaAxQgMgFgGgMQgHgKABgQIAAg8IAdAAIAAA7QAAALAFAHQAHAGAJABQAKgBAGgGQAGgHAAgLIAAg7IAeAAIAAA8QgBAOgGAMQgHAMgLAFQgMAHgPAAQgOAAgMgHg");
	this.shape_29.setTransform(171.7,119.45);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#14431F").s().p("AgeAyQgNgHgIgOQgIgMAAgRQAAgQAIgMQAIgOANgGQAOgIAQAAQARAAAOAIQANAGAIAOQAIAMAAAQQAAARgIAMQgIAOgNAHQgNAHgSAAQgQAAgOgHgAgPgaQgHAFgDAGQgEAIgBAHQABAIAEAIQAEAHAGAEQAIAEAHAAQAIAAAIgEQAGgDAFgIQAEgHgBgJQABgIgEgHQgEgHgHgEQgIgEgIAAQgHAAgIAEg");
	this.shape_30.setTransform(158.7,119.3);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#14431F").s().p("AgyBKIAAgZIAJAAQAIAAAEgBQAGgEACgDIAHgOIABgBIguhjIAgAAIAcBHIAchHIAfAAIgwBqQgIARgGAIQgFAIgKAEQgJAEgNAAg");
	this.shape_31.setTransform(146.45,121.3);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#14431F").s().p("AgcAyQgOgIgIgNQgHgMAAgRQAAgPAHgNQAIgNAOgHQANgIAPAAQASAAAMAIQAOAHAHANQAHANAAAPIgBAIIhWAAQABAFADAFQADAIAHADQAGAFAJAAQAJgBAHgDQAHgEAEgHIAcAAQgGASgOAKQgQAKgTAAQgPAAgNgHgAgPgcQgHADgDAIIgDAIIA5AAQgBgFgCgEQgEgIgHgDQgFgEgKAAQgIAAgHAFg");
	this.shape_32.setTransform(129.55,119.3);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#14431F").s().p("AgLA2IguhrIAfAAIAaBIIAbhIIAgAAIgtBrg");
	this.shape_33.setTransform(117.5,119.3);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#14431F").s().p("AgfAyQgNgIgHgNQgIgMAAgRQAAgPAIgNQAHgOANgGQANgIAQAAQAOAAAMAIIAKAHIAEgMIAWAAIAABrIgXAAIgEgLQgEAEgFADQgMAHgOAAQgQAAgNgHgAgOgaQgGADgFAIQgEAIAAAHQAAAJAEAHQAEAHAHAEQAHAEAIABQAJgBAHgEQAHgDAEgIQAEgHAAgJQAAgHgEgIQgEgHgHgEQgGgEgKAAQgJAAgGAEg");
	this.shape_34.setTransform(104.175,119.3);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#14431F").s().p("AAcBGIAAg5Ig3AAIAAA5IgeAAIAAiLIAeAAIAAA2IA3AAIAAg2IAeAAIAACLg");
	this.shape_35.setTransform(90.35,117.7);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#14431F").s().p("AggAvQgMgKgBgRIAcAAQAAAHAGAFQAEADAIAAQAHAAAFgDQAFgDAAgGQAAgFgDgCQgEgDgEgBIgMgDQgLgBgIgDQgJgDgFgGQgGgGAAgNQAAgKAGgHQAGgJAKgDQAIgEAOAAQATAAAMAJQANAKAAAQIgbAAQAAgHgFgDQgEgEgIAAQgHAAgEADQgEADAAAFQAAAFACACQADACAFACIALACQAMACAJACQAIAEAFAFQAGAHAAANQAAAKgFAIQgGAIgLAEQgKAFgOAAQgUAAgMgKg");
	this.shape_36.setTransform(443.075,78.1);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#14431F").s().p("AgfBEQgNgIgHgMQgHgOAAgQQAAgQAHgMQAHgNANgIQANgHAQAAQAOAAANAHIAGAEIAAgvIAcAAIAACSIgWAAIgDgMIgJAIQgNAHgOAAQgQAAgNgHgAgOgJQgIAGgDAFQgEAHAAAJQAAAIAEAIQAEAHAHAEQAGAEAJAAQAKAAAGgEQAGgDAFgIQAEgIAAgIQAAgJgEgHQgDgFgIgGQgHgDgJAAQgIAAgHADg");
	this.shape_37.setTransform(430.525,76.3);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#14431F").s().p("AAaA2Igag7IgYA7IgYAAIgkhrIAgAAIAUBCIAchBIAIAAIAeBCIAUhDIAeAAIgjBrg");
	this.shape_38.setTransform(415.55,78.1);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#14431F").s().p("AgeAyQgOgIgHgNQgIgNAAgQQAAgQAIgMQAHgNAOgIQAOgHAQAAQAQAAAOAHQAOAHAIAOQAIANAAAPQAAAPgIAOQgHANgOAIQgOAHgRAAQgRAAgNgHgAgPgaQgHADgEAIQgDAGAAAJQAAAJADAHQAEAHAHADQAHAFAIAAQAJAAAHgFQAHgDAEgHQADgHAAgJQAAgJgDgGQgEgIgHgDQgIgEgIAAQgHAAgIAEg");
	this.shape_39.setTransform(400.55,78.1);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgEQAJgEAMAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAFAAAHIAAA5g");
	this.shape_40.setTransform(390.675,78.075);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#14431F").s().p("AgcAyQgNgIgHgMQgJgNABgRQgBgQAJgMQAHgNANgIQANgHARAAQAOAAAMAGQALAEAIALQAHAIAEAPIgdAAQgDgIgIgFQgHgFgJAAQgIAAgGAEQgHADgEAIQgEAHAAAIQAAAIAEAIQADAGAIAFQAGAEAIAAQAIAAAIgGQAIgEADgJIAdAAQgDANgHAKQgJALgMAFQgKAGgPAAQgRAAgNgHg");
	this.shape_41.setTransform(379.7,78.1);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#14431F").s().p("AgyBKIAAgZIAJAAQAJAAADgCQAEgBAEgFQAFgGADgJIAAgBIguhiIAgAAIAcBGIAchGIAfAAIgwBqQgIAQgGAJQgGAIgJAEQgKAEgMAAg");
	this.shape_42.setTransform(363.05,80.1);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#14431F").s().p("AggAyQgMgIgIgNQgGgMgBgRQABgRAGgLQAJgOALgHQANgHARAAQAOAAANAIIAJAHIADgMIAXAAIAABrIgYAAIgDgLIgIAHQgNAHgOAAQgRAAgNgHgAgOgbQgIAFgDAHQgFAHABAIQgBAIAFAIQAEAIAHADQAGAEAJAAQAJAAAHgEQAHgDAEgIQADgHAAgJQAAgJgDgGQgEgHgHgFQgIgDgIAAQgIAAgHADg");
	this.shape_43.setTransform(349.6,78.1);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#14431F").s().p("AgfBEQgNgIgHgMQgHgOAAgQQAAgQAHgMQAHgNANgIQANgHAQAAQAOAAANAHIAGAEIAAgvIAcAAIAACSIgWAAIgDgMIgJAIQgNAHgOAAQgQAAgNgHgAgOgJQgIAGgDAFQgEAHAAAJQAAAIAEAIQAEAHAHAEQAHAEAIAAQAKAAAGgEQAGgDAFgIQAEgIAAgIQAAgJgEgHQgEgGgHgFQgHgDgJAAQgHAAgIADg");
	this.shape_44.setTransform(335.675,76.3);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#14431F").s().p("AgOBMIAAhrIAdAAIAABrgAgOgwIAAgaIAdAAIAAAag");
	this.shape_45.setTransform(326.275,75.95);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#14431F").s().p("AgOBKIAAiTIAcAAIAACTg");
	this.shape_46.setTransform(320.6,76.15);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#14431F").s().p("AgeAyQgOgIgHgNQgIgNAAgQQAAgQAIgMQAIgNANgIQAPgHAPAAQAQAAAOAHQAOAHAIAOQAIANAAAPQAAAPgIAOQgHANgOAIQgOAHgRAAQgPAAgPgHgAgOgaQgIADgDAIQgFAGAAAJQAAAJAFAHQADAHAIADQAGAFAIAAQAKAAAGgFQAHgDAEgHQADgHAAgJQAAgJgDgGQgFgIgGgDQgIgEgIAAQgHAAgHAEg");
	this.shape_47.setTransform(311.15,78.1);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#14431F").s().p("AAWBKIAAg9QAAgMgFgGQgFgGgKgBQgHABgEADQgGACgDAHQgDAFgBAHIAAA9IgcAAIAAiTIAcAAIAAAxIAKgHQAJgGANAAQAMAAAJAGQAKAGAGALQAEAKAAANIAABBg");
	this.shape_48.setTransform(298.1,76.15);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgEQAJgEAMAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAFAAAHIAAA5g");
	this.shape_49.setTransform(283.975,78.075);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#14431F").s().p("AgeAyQgOgIgHgNQgIgNAAgQQAAgQAIgMQAHgNAOgIQAPgHAPAAQARAAANAHQAOAHAIAOQAIANAAAPQAAAPgIAOQgHANgOAIQgOAHgRAAQgQAAgOgHgAgPgaQgGADgEAIQgEAGAAAJQAAAJAEAHQADAHAHADQAHAFAIAAQAKAAAGgFQAHgDAEgHQADgHAAgJQAAgJgDgGQgEgIgHgDQgIgEgIAAQgHAAgIAEg");
	this.shape_50.setTransform(272.65,78.1);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#14431F").s().p("AgSBMIAAhUIgTAAIAAgWIAUAAIAAgKQAAgKADgJQAFgJAHgDQAGgDANAAIAVAAIAAAVIgNAAQgFABgEACQgEABgBADQgCAEABAFIAAAHIAcAAIAAAWIgcAAIAABUg");
	this.shape_51.setTransform(262.2,75.95);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgOAAgPQAAgPAIgNQAHgNANgIQAPgHAOAAQARAAAOAHQANAIAHANQAHAMAAAQIAAAHIhXAAQABAGACAEQAFAIAGAFQAHAEAIAAQAJAAAHgEQAIgFADgGIAdAAQgHARgPALQgPAKgTAAQgPAAgOgHgAgPgdQgGAFgFAHIgCAIIA6AAIgEgKQgEgHgHgDQgGgEgJAAQgIAAgHAEg");
	this.shape_52.setTransform(246.95,78.1);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#14431F").s().p("AA0A4IAAg/QAAgLgEgGQgFgGgIAAQgGAAgFADQgEAEgDAGQgDAGAAAGIAAA9IgbAAIAAg/QAAgLgFgGQgFgGgIAAQgGAAgFAEQgEACgDAHQgDAGAAAGIAAA9IgdAAIAAhrIAVAAIAEAMQAGgHAGgDQAJgFALgBQAMABAJAFQAGAFAFAHQAHgIAHgEQAKgFALgBQAMABAIAFQAJAFAFAKQAFAJAAAMIAABFg");
	this.shape_53.setTransform(231.125,77.95);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#14431F").s().p("AgOBMIAAhrIAdAAIAABrgAgOgwIAAgaIAdAAIAAAag");
	this.shape_54.setTransform(218.75,75.95);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#14431F").s().p("AASBEQgRAAgKgLQgKgKAAgRIAAguIgTAAIAAgHIApgsIAGAAIAAAcIAeAAIAAAXIgeAAIAAAqQAAAIAFAEQAEAEAIAAIANAAIAAAag");
	this.shape_55.setTransform(211.425,76.7);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#14431F").s().p("AggAyQgNgIgHgNQgHgNAAgQQAAgPAHgNQAIgOAMgHQANgHAQAAQAPAAAMAIQAFACAFAFIADgMIAXAAIAABrIgXAAIgEgMIgJAIQgMAHgPAAQgQAAgNgHgAgOgbQgIAGgDAGQgEAHAAAIQAAAIAEAIQAEAHAHAEQAGAEAJAAQAJAAAHgEQAGgDAFgIQAEgIAAgIQAAgIgEgHQgEgHgHgFQgIgDgIAAQgHAAgIADg");
	this.shape_56.setTransform(195.725,78.1);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgEQAJgEAMAAIAJAAIAAAaIgNAAQgHAAgGADQgFADgCAGQgDAFAAAHIAAA5g");
	this.shape_57.setTransform(185.875,78.075);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#14431F").s().p("AASBEQgSAAgJgLQgKgJAAgSIAAguIgTAAIAAgHIApgsIAGAAIAAAcIAdAAIAAAXIgdAAIAAAqQAAAIAFAEQAEAEAIAAIANAAIAAAag");
	this.shape_58.setTransform(176.725,76.7);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#14431F").s().p("AAYA2IgYgnIgXAnIggAAIAlg4IgjgzIAhAAIAUAiIAWgiIAfAAIgiAzIAmA4g");
	this.shape_59.setTransform(167.2,78.1);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#14431F").s().p("AgdAyQgMgHgJgOQgHgOAAgPQAAgPAHgNQAJgOAMgHQAOgHAPAAQAQAAAOAHQANAHAIAOQAHANAAAPIgBAHIhWAAQABAGACAEQAEAIAHAFQAHAEAIAAQAJAAAHgEQAHgEAEgHIAcAAQgGARgPALQgOAKgUAAQgPAAgOgHgAgPgdQgHAFgEAHIgCAIIA5AAQgBgGgCgEQgEgHgHgDQgHgEgIAAQgHAAgIAEg");
	this.shape_60.setTransform(155.625,78.1);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#14431F").s().p("AgcAyQgOgIgIgNQgHgOAAgPQAAgPAHgNQAIgNAOgIQAOgHAOAAQARAAANAHQAOAIAHANQAHANAAAPIgBAHIhWAAQABAGACAEQAEAIAHAFQAHAEAIAAQAIAAAIgEQAHgEAEgHIAcAAQgGARgOALQgQAKgTAAQgPAAgNgHgAgPgdQgHAFgEAHIgCAIIA6AAIgEgKQgFgHgFgDQgIgEgIAAQgIAAgHAEg");
	this.shape_61.setTransform(138.1,78.1);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#14431F").s().p("AgMA2IguhrIAgAAIAbBIIAahIIAgAAIguBrg");
	this.shape_62.setTransform(126.075,78.1);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#14431F").s().p("AgfAyQgOgJgGgMQgIgNAAgQQAAgPAIgNQAGgNAOgIQANgHAQAAQAOAAAMAIQAGACAEAFIAEgMIAWAAIAABrIgXAAIgEgLIgJAHQgMAHgOAAQgQAAgNgHgAgOgbQgHAFgEAHQgEAHAAAIQAAAIAEAIQAFAIAGADQAGAEAJAAQAKAAAGgEQAHgDAEgIQAEgHAAgJQAAgJgEgGQgEgHgHgFQgHgDgJAAQgIAAgHADg");
	this.shape_63.setTransform(112.725,78.1);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgOAAgPQAAgPAIgNQAHgNANgIQAPgHAOAAQARAAAOAHQANAIAHANQAHANAAAPIAAAHIhXAAQABAGACAEQAFAIAGAFQAHAEAIAAQAIAAAIgEQAHgEADgHIAdAAQgGARgPALQgPAKgTAAQgPAAgOgHgAgPgdQgGAFgFAHIgDAIIA7AAIgEgKQgFgHgGgDQgHgEgIAAQgIAAgHAEg");
	this.shape_64.setTransform(99.7,78.1);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#14431F").s().p("AgqBGIAAiLIAfAAIAABvIA2AAIAAAcg");
	this.shape_65.setTransform(88.85,76.5);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#14431F").s().p("AgdAyQgNgIgIgNQgHgNAAgQQAAgPAHgNQAIgNANgIQAOgHAPAAQARAAANAHQANAIAIANQAHANAAAPIgBAIIhWAAQABAGACAEQAEAIAHADQAHAFAIAAQAJAAAHgEQAHgEAEgHIAcAAQgGASgPAKQgNAKgVAAQgPAAgOgHgAgPgcQgHADgEAIIgCAIIA5AAIgDgJQgEgHgHgEQgIgDgHgBQgHAAgIAFg");
	this.shape_66.setTransform(485.025,36.85);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#14431F").s().p("AA1A3IAAg+QAAgLgFgGQgEgFgJAAQgFAAgGACQgEAFgDAFQgDAGAAAHIAAA7IgbAAIAAg+QAAgLgFgFQgFgHgIABQgGAAgEACQgGAFgCAFQgDAGAAAHIAAA7IgdAAIAAhrIAVAAIAEANQAFgGAHgEQAKgFALgBQAKABAKAFQAHAFAEAHQAFgHAJgFQAKgFALgBQAMABAIAFQAJAGAFAJQAFAKAAAMIAABDg");
	this.shape_67.setTransform(469.175,36.7);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#14431F").s().p("AgeAyQgNgHgIgOQgIgMAAgRQAAgPAIgNQAIgNANgIQAOgHAQAAQARAAAOAHQAOAIAHANQAIANAAAPQAAARgIAMQgHANgOAIQgOAHgRAAQgQAAgOgHgAgPgZQgHAEgDAGQgEAHAAAIQAAAKAEAGQADAIAIADQAHAEAHAAQAJAAAHgEQAHgDAEgIQAEgHAAgJQAAgHgEgIQgEgHgHgDQgGgEgKAAQgIAAgHAEg");
	this.shape_68.setTransform(452.975,36.85);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#14431F").s().p("AAWBJIAAg8QABgMgGgGQgFgHgKAAQgFAAgHAEQgGAEgCAFQgDAFgBAHIAAA8IgdAAIAAiRIAdAAIAAAwQAFgEAFgDQALgGALAAQAMAAAJAGQAJAGAHALQAEAKABANIAABAg");
	this.shape_69.setTransform(439.95,34.925);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#14431F").s().p("AgcAyQgOgIgHgNQgIgNAAgQQAAgPAIgNQAHgNAOgIQANgHAPAAQARAAAOAHQANAIAHANQAHANAAAPIAAAIIhWAAQAAAGACAEQAFAIAGADQAHAFAIAAQAJAAAHgEQAGgDAFgIIAcAAQgHATgOAJQgOAKgUAAQgOAAgOgHgAgPgcQgGADgFAIIgCAIIA6AAIgEgJQgEgHgGgEQgJgDgHgBQgIAAgHAFg");
	this.shape_70.setTransform(422.35,36.85);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#14431F").s().p("AgMA2IguhrIAgAAIAaBJIAbhJIAgAAIguBrg");
	this.shape_71.setTransform(410.325,36.85);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#14431F").s().p("AggAyQgMgHgHgOQgIgMABgRQgBgQAIgMQAGgNANgIQAOgHAPAAQAOAAANAHIAKAHIAEgLIAVAAIAABrIgWAAIgEgLIgJAHQgNAHgOAAQgPAAgOgHgAgOgaQgIAEgDAHQgEAHgBAIQABAJAEAHQADAHAIAEQAHAEAIAAQAJAAAGgEQAHgDAFgIQADgGAAgKQAAgJgDgGQgEgHgIgEQgGgEgJAAQgIAAgHAEg");
	this.shape_72.setTransform(397,36.875);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgNAAgQQAAgPAIgNQAHgNANgIQAOgHAPAAQARAAAOAHQAMAIAIANQAHANAAAPIAAAIIhXAAQABAGADAEQAEAIAGADQAHAFAIAAQAJAAAHgEQAGgDAFgIIAdAAQgIATgOAJQgOAKgUAAQgPAAgOgHgAgPgcQgGADgEAIIgDAIIA6AAIgEgJQgDgHgIgEQgHgDgIgBQgIAAgHAFg");
	this.shape_73.setTransform(383.95,36.85);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#14431F").s().p("AgOBJIAAiRIAdAAIAACRg");
	this.shape_74.setTransform(374.675,34.925);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#14431F").s().p("AgaAxQgMgFgGgMQgGgLgBgPIAAg9IAeAAIAAA8QAAALAGAHQAGAGAJABQAKgBAGgGQAGgHAAgLIAAg8IAeAAIAAA9QAAAOgHAMQgGAMgMAFQgMAHgPAAQgPAAgLgHg");
	this.shape_75.setTransform(360.85,37);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#14431F").s().p("AgeAyQgNgIgIgNQgIgNAAgQQAAgPAIgNQAHgNAOgIQAOgHAQAAQARAAAOAHQAOAIAHANQAIANAAAPQAAARgIAMQgIAOgNAHQgOAHgRAAQgPAAgPgHgAgOgZQgIAEgDAGQgFAIAAAHQAAAJAFAHQADAHAIAEQAGAEAIAAQAJAAAHgEQAHgEAEgHQAEgHAAgJQAAgHgEgIQgEgGgHgEQgGgEgKAAQgJAAgFAEg");
	this.shape_76.setTransform(347.85,36.85);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#14431F").s().p("AgzBKIAAgYIAKAAQAGAAAGgDQAGgCACgEIAHgOIABgBIguhjIAgAAIAcBHIAbhHIAgAAIgwBqQgJASgEAHQgHAIgJAFQgJADgNAAg");
	this.shape_77.setTransform(335.625,38.85);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#14431F").s().p("AgdAyQgNgIgIgNQgHgNAAgQQAAgPAHgNQAIgNANgIQANgHAQAAQARAAAOAHQAMAIAIANQAHANAAAPIAAAIIhXAAQABAFADAFQAEAIAGADQAHAFAIAAQAIAAAIgEQAHgDAEgIIAdAAQgIASgOAKQgOAKgUAAQgQAAgNgHgAgPgcQgGADgEAIIgEAIIA7AAIgEgJQgEgHgHgEQgHgDgIgBQgIAAgHAFg");
	this.shape_78.setTransform(318.7,36.85);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#14431F").s().p("AggA2IAAhrIAUAAIAFAOQAEgFAGgFQAJgEALAAIAKAAIAAAaIgNAAQgIAAgFADQgGAEgBAFQgDAGAAAHIAAA4g");
	this.shape_79.setTransform(309.025,36.85);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#14431F").s().p("AgeAyQgNgHgIgOQgIgMAAgRQAAgPAIgNQAIgNANgIQAOgHAQAAQARAAAOAHQAOAIAHANQAIANAAAPQAAARgIAMQgHANgOAIQgOAHgRAAQgQAAgOgHgAgPgZQgHAEgDAGQgEAHAAAIQAAAKAEAGQADAIAIADQAHAEAHAAQAJAAAHgEQAHgDAEgIQAEgHAAgJQAAgHgEgIQgEgHgHgDQgGgEgKAAQgIAAgHAEg");
	this.shape_80.setTransform(297.675,36.85);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#14431F").s().p("AgSBLIAAhTIgTAAIAAgWIATAAIAAgJQABgNADgHQAEgIAIgEQAHgDALAAIAWAAIAAAWIgOAAQgFAAgDABQgEACgCAEQgBAEAAAFIAAAGIAdAAIAAAWIgcAAIAABTg");
	this.shape_81.setTransform(287.25,34.7);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgMAAgRQAAgQAIgMQAHgNANgIQAOgHAPAAQASAAAMAHQANAIAIANQAHANAAAPIAAAIIhXAAQABAGADAEQAEAIAGADQAHAFAIAAQAJAAAHgEQAHgDAEgIIAcAAQgGASgPAKQgNAKgVAAQgPAAgOgHgAgPgcQgHADgEAIIgCAIIA6AAQgBgFgDgEQgEgHgHgEQgIgDgHgBQgIAAgHAFg");
	this.shape_82.setTransform(276.775,36.85);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#14431F").s().p("AgXBEIgKgIIgDAMIgWAAIAAiSIAdAAIAAAwIAGgFQAMgHAOAAQAQAAANAHQAOAIAGANQAHALAAARQAAARgHAMQgGANgOAIQgNAHgQAAQgOAAgMgHgAgQgIQgIAFgDAFQgEAGAAAKQAAAKAEAGQAEAGAHAFQAHAEAJAAQAIAAAHgEQAGgDAFgIQAEgIAAgIQAAgJgEgHQgEgGgHgEQgHgEgIAAQgJAAgHAEg");
	this.shape_83.setTransform(263.725,35.075);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#14431F").s().p("AgdAyQgNgIgHgNQgIgMAAgRQAAgQAIgMQAHgNANgIQAOgHAPAAQASAAAMAHQANAIAIANQAHANAAAPIAAAIIhXAAQABAGADAEQAEAIAGADQAHAFAIAAQAJAAAHgEQAHgDAEgIIAcAAQgGASgPAKQgNAKgVAAQgPAAgOgHgAgPgcQgHADgEAIIgCAIIA6AAQgBgFgDgEQgEgHgHgEQgIgDgHgBQgIAAgHAFg");
	this.shape_84.setTransform(245.375,36.85);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#14431F").s().p("AASBEQgSAAgJgKQgKgKAAgSIAAgtIgTAAIAAgHIApgtIAGAAIAAAcIAeAAIAAAYIgeAAIAAApQAAAHAFAFQAEAEAIAAIANAAIAAAag");
	this.shape_85.setTransform(234.575,35.45);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#14431F").s().p("AggAyQgMgHgIgOQgHgNAAgQQAAgPAHgNQAHgNANgIQANgHAQAAQAOAAANAHQAFADAFAEIADgLIAXAAIAABrIgXAAIgDgLQgFAEgFADQgNAHgOAAQgQAAgNgHgAgOgaQgIAFgDAGQgEAGAAAJQAAAKAEAGQADAGAIAFQAIAEAHAAQAIAAAIgEQAGgDAFgIQAEgIAAgIQAAgIgEgHQgEgHgHgEQgIgEgIAAQgHAAgIAEg");
	this.shape_86.setTransform(223.125,36.875);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#14431F").s().p("AgiBCQgPgLgDgRIAcAAQACAGAHAFQAIAEAIAAQANAAAIgIQAIgIAAgNIAAgFIgHAFQgMAHgOAAQgPAAgNgHQgMgHgHgMQgHgMAAgPQAAgPAHgMQAHgMAMgIQANgHAPAAQAOAAAMAIQAGADAFAFIADgNIAVAAIAABeQAAARgHANQgHAMgNAHQgNAHgRAAQgUAAgPgLgAgNgwQgHAEgEAHQgEAHAAAIQAAAIAEAHQAEAHAHADQAHAEAHAAQAIAAAHgEQAHgDAEgGQAEgHAAgJQAAgIgEgHQgEgHgHgEQgGgDgJAAQgIAAgGADg");
	this.shape_87.setTransform(209.375,38.825);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#14431F").s().p("AggA2IAAhrIAVAAIAEAOQAFgGAFgEQAJgEAMAAIAJAAIAAAaIgNAAQgIAAgFADQgFADgCAGQgDAFAAAIIAAA4g");
	this.shape_88.setTransform(195.325,36.85);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#14431F").s().p("AgaAxQgMgFgGgMQgHgLABgPIAAg9IAdAAIAAA8QAAALAFAHQAHAGAJABQAKgBAGgGQAGgHAAgLIAAg8IAeAAIAAA9QgBAOgGAMQgHAMgLAFQgMAHgPAAQgOAAgMgHg");
	this.shape_89.setTransform(184.3,37);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#14431F").s().p("AgeAyQgNgHgIgOQgIgMAAgRQAAgQAIgMQAHgNAOgIQAOgHAQAAQARAAAOAHQAOAIAHANQAIAMAAAQQAAARgIAMQgHANgOAIQgOAHgRAAQgQAAgOgHgAgPgZQgHAEgDAGQgEAIgBAHQABAJAEAHQADAHAHAEQAIAEAHAAQAIAAAIgEQAHgDAEgIQAEgGgBgKQABgIgEgHQgEgHgHgDQgGgEgKAAQgIAAgHAEg");
	this.shape_90.setTransform(171.3,36.85);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#14431F").s().p("AgyBKIAAgYIAJAAQAGAAAGgDQAGgCACgEIAHgOIABgBIguhjIAgAAIAcBHIAchHIAfAAIgwBqQgIASgGAHQgFAHgKAGQgIADgOAAg");
	this.shape_91.setTransform(159.05,38.85);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#14431F").s().p("AAQBJIgkg0IAAA0IgeAAIAAiRIAeAAIAABWIAigwIAhAAIgmAzIAqA4g");
	this.shape_92.setTransform(143.6,34.925);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#14431F").s().p("AgcAyQgOgIgHgNQgHgMgBgRQABgPAHgNQAHgNAOgIQAOgHAQAAQAPAAALAGQAMAFAHAKQAIAKACANIgcAAQgDgIgHgFQgIgFgJAAQgJAAgGAEQgHAEgDAHQgEAHAAAIQAAAJAEAHQADAHAHAEQAGAEAJAAQAJAAAIgFQAGgFAEgJIAdAAQgDANgIALQgIAKgLAFQgLAGgPAAQgQAAgOgHg");
	this.shape_93.setTransform(130.95,36.875);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#14431F").s().p("AgdAyQgMgGgJgPQgHgNAAgQQAAgPAHgNQAJgOAMgHQAOgHAPAAQARAAANAHQANAIAIANQAHANAAAPIgBAIIhWAAQABAGACAEQAEAIAHADQAHAFAIAAQAJAAAHgEQAHgDAEgIIAcAAQgGASgPAKQgNAKgVAAQgPAAgOgHgAgPgcQgHADgEAIIgCAIIA5AAQgBgGgCgDQgEgHgHgEQgIgDgHgBQgHAAgIAFg");
	this.shape_94.setTransform(118.125,36.85);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#14431F").s().p("AAWBJIAAg8QAAgNgFgFQgGgHgJAAQgGAAgGAEQgGAEgCAFQgDAFAAAHIAAA8IgeAAIAAiRIAeAAIAAAwIAJgHQAKgGALAAQANAAAJAGQAKAGAFALQAGALAAAMIAABAg");
	this.shape_95.setTransform(105.275,34.925);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#14431F").s().p("AgjA/QgRgIgKgRQgJgRAAgVQAAgUAJgQQAKgRARgJQAQgKAVAAQASAAAOAHQAPAHAKAMQAJAMAEASIgfAAQgFgOgKgGQgKgIgOAAQgLAAgKAGQgKAFgFALQgGALAAALQAAAMAGALQAFALAKAFQAKAGALAAQANAAALgIQALgJAEgNIAfAAQgDARgKAOQgJAMgPAIQgQAHgRAAQgVAAgQgKg");
	this.shape_96.setTransform(90.975,35.275);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("EgmYALuQhUAAg8g7Qg7g8AAhTIAAxGQAAhUA7g8QA8g7BUAAMBMxAAAQBUAAA7A7QA8A8AABUIAARGQAABTg8A8Qg7A7hUAAg");
	this.shape_97.setTransform(266,75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,532,150);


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
	this.shape.graphics.f("#4EBF27").s().p("AjZCgIAphQQBGBKB0AAQB3AAgBg3QAAgagcgMQgfgMhFgHQgpgEgogIQgkgJgegOQgggOgRgaQgRgZAAgjQAAhFA5gnQA5gmBcAAQB6AABLA+IgoBPQg7g1higCQgUAAgVADQgTACgSAFQgSAGgLALQgKAKAAAPQAAAZAdAJQAdAJBCAGIAIABQAxAEAkAJQAjAIAeARQAeAOAPAaQAOAaAAAkQAABFg2ApQg2AphlAAQiIAAhZhQg");
	this.shape.setTransform(21.75,24.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4EBF27").s().p("AjODiIAAnDIGXAAIAABWIk7AAIAABeIEVAAIAABVIkVAAIAABjIFBAAIAABXg");
	this.shape_1.setTransform(70.625,24.05);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4EBF27").s().p("ABbBhIhbi6IhaC6QhUAYg+A9IC3lrIBqAAIC4FrQg9g9hVgYg");
	this.shape_2.setTransform(122.75,19.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4EBF27").s().p("ACyBUQghgngtgWQgwgXg0AAQgzAAgvAXQguAWghAnIhnAAQAphMBKgtQBMguBZAAQBaAABMAuQBKAtApBMg");
	this.shape_3.setTransform(122.725,38.225);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAQAxQgNgBgGgHQgIgHAAgNIAAgpIgOAAIAAgBIAZgbIAAAAIAAASIAaAAIAAAKIgaAAIAAAoQABAIAEAEQAEAEAJABIAIAAIAAAMg");
	this.shape_4.setTransform(206.6,41.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgVAoIAAhPIAJAAIACAMQAJgMAQAAIAHAAIAAAMIgIAAQgLAAgFAGQgGAHAAAMIAAAqg");
	this.shape_5.setTransform(201.5,42.675);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgdAeQgNgMAAgSQAAgKAGgKQAGgKAKgFQAKgGAKAAQAMAAAKAGQAJAFAGAKQAFAKABAKQgBAMgFAJQgGAKgJAFQgKAGgMAAQgRAAgMgMgAgUgUQgIAIAAAMQAAANAIAIQAJAJALAAQAMAAAJgJQAJgIgBgNQABgMgJgIQgIgIgNAAQgMAAgIAIg");
	this.shape_6.setTransform(193.2,42.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgpA3IAAhrIAJAAIADAMQAEgGAJgEQAJgEAIAAQALAAAKAFQAKAGAFAJQAFAKAAAMQAAAQgMAMQgMAMgRAAQgIAAgIgDQgIgEgFgFIAAAngAgUghQgJAIAAANQAAAMAJAIQAIAIAMAAQAMAAAJgIQAIgIAAgMQAAgMgIgKQgIgIgNAAQgMAAgIAJg");
	this.shape_7.setTransform(183.525,44.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgVAoIAAhPIAJAAIACAMQAJgMAQAAIAHAAIAAAMIgIAAQgLAAgFAGQgGAHAAAMIAAAqg");
	this.shape_8.setTransform(175.825,42.675);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgFA2IAAhPIALAAIAABPgAgGgnIAAgOIANAAIAAAOg");
	this.shape_9.setTransform(170.525,41.275);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAiA0IgJgZIgxAAIgLAZIgNAAIAqhnIAMAAIArBngAgTAPIAmAAIgTgwg");
	this.shape_10.setTransform(163.5,41.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgFA2IAAhrIALAAIAABrg");
	this.shape_11.setTransform(244.675,23.825);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgVAkQgKgFgFgKQgFgKAAgLQAAgRAMgMQALgMASAAQAJAAAIAEQAIAEAGAGIABgMIAKAAIAABPIgKAAIgCgMQgFAGgIAEQgIAEgJAAQgMAAgJgGgAgUgUQgIAIAAAMQAAANAIAIQAJAJALgBQAMABAJgJQAIgJAAgMQAAgLgIgJQgIgIgNAAQgMAAgIAIg");
	this.shape_12.setTransform(237.325,25.25);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAWApIAAgsQAAgNgFgGQgFgGgLAAQgJAAgHAHQgHAIAAALIAAArIgMAAIAAhPIAJAAIACAMQAFgGAHgEQAHgEAIAAQAPAAAIAKQAJAJAAAPIAAAvg");
	this.shape_13.setTransform(227.8,25.175);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgdAeQgMgMAAgSQAAgLAFgJQAFgJAKgGQAKgFALgBQAMABAKAFQAKAGAFAJQAFAJAAALQAAALgFAKQgFAKgKAFQgKAFgMABQgRAAgMgMgAgUgUQgIAIAAAMQAAANAIAIQAIAJAMgBQANABAIgJQAIgIAAgNQAAgMgIgIQgIgIgNAAQgMAAgIAIg");
	this.shape_14.setTransform(218.125,25.25);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgFA2IAAhPIALAAIAABPgAgGgnIAAgOIANAAIAAAOg");
	this.shape_15.setTransform(211.375,23.85);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAQAxQgNgBgHgHQgHgIAAgMIAAgoIgOAAIAAgDIAZgaIABAAIAAARIAZAAIAAAMIgZAAIAAAnQAAAJAEADQAEAFAIAAIAJAAIAAAMg");
	this.shape_16.setTransform(206.475,24.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgVAkQgKgFgFgKQgFgKAAgLQAAgRAMgMQALgMASAAQAJAAAIAEQAIAEAGAGIABgMIAKAAIAABPIgKAAIgCgMQgFAHgIADQgIAEgJAAQgMAAgJgGgAgUgUQgIAIAAAMQAAANAIAIQAJAJALgBQAMABAJgJQAIgJAAgMQAAgLgIgJQgIgIgNAAQgMAAgIAIg");
	this.shape_17.setTransform(198.175,25.25);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAXApIAAgsQAAgNgGgGQgFgGgKAAQgKAAgHAHQgHAIAAALIAAArIgMAAIAAhPIAJAAIACAMQAFgGAHgEQAHgEAIAAQAPAAAIAKQAJAJAAAPIAAAvg");
	this.shape_18.setTransform(188.65,25.175);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgVAoIAAhPIAJAAIACAMQAKgMAPAAIAHAAIAAAMIgIAAQgLAAgFAGQgGAHAAAMIAAAqg");
	this.shape_19.setTransform(181.575,25.225);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgUAkQgJgFgFgKQgGgKABgLQgBgLAGgJQAFgKAJgFQAJgFALgBQANAAAIAGQAJAEAFALQAGALAAAJIgBAFIhDAAQACALAHAHQAJAGAJAAQAIAAAHgDQAGgEAEgGIAOAAQgGAMgKAHQgJAHgOAAQgLAAgJgGgAgRgXQgIAHgCAKIA3AAQgCgKgIgHQgHgGgLAAQgJAAgIAGg");
	this.shape_20.setTransform(173.5,25.25);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AAQAxQgNgBgHgHQgHgIAAgMIAAgoIgOAAIAAgDIAZgaIABAAIAAARIAZAAIAAAMIgZAAIAAAnQAAAIAEAEQAEAFAJAAIAIAAIAAAMg");
	this.shape_21.setTransform(165.9,24.4);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AAXApIAAgsQAAgMgGgHQgGgGgKAAQgJAAgHAHQgHAHAAAMIAAArIgMAAIAAhPIAIAAIADAMQAEgGAIgEQAHgEAIAAQAPAAAIAKQAIAJAAAPIAAAvg");
	this.shape_22.setTransform(158.475,25.175);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgGA0IAAhnIANAAIAABng");
	this.shape_23.setTransform(151.6,24.075);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgVAkQgJgGgGgJQgFgKAAgLQAAgRAMgMQAMgMARAAQAJAAAIAEQAIADAGAHIABgMIAKAAIAABPIgKAAIgCgMQgEAGgJAEQgJAEgIAAQgLAAgKgGgAgUgUQgIAIAAAMQAAANAIAIQAIAIAMAAQANAAAIgIQAIgIAAgNQAAgMgIgIQgJgJgMAAQgLAAgJAJg");
	this.shape_24.setTransform(254.875,7.825);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AAuApIgBguQAAgLgEgGQgFgGgJAAQgIAAgHAHQgGAIAAALIAAArIgLAAIAAguQAAgLgFgGQgEgGgJAAQgJAAgGAHQgHAIAAALIAAArIgMAAIAAhPIAJAAIACALQAFgHAGgCQAHgEAIAAQAIAAAGAEQAGADADAIQAGgIAGgDQAHgEAIAAQANAAAHAJQAIAJAAANIAAAyg");
	this.shape_25.setTransform(243.075,7.725);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgdAeQgMgMAAgSQAAgLAFgKQAFgIAKgGQAJgGAMAAQANAAAJAGQAJAFAGAJQAFAJAAAMQAAAMgFAJQgFAKgKAFQgKAGgMAAQgRAAgMgMgAgUgUQgIAIAAAMQAAANAIAIQAIAIAMAAQANAAAIgIQAJgJAAgMQAAgMgJgIQgIgJgNAAQgMAAgIAJg");
	this.shape_26.setTransform(231.125,7.825);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgTAkQgJgGgGgJQgFgKAAgLQAAgLAFgJQAGgKAJgFQAJgGALAAQAOAAALAIQALAIADANIgMAAQgEgIgHgEQgHgFgJAAQgLAAgIAJQgIAIAAAMQAAANAIAIQAIAIALAAQAJAAAHgEQAHgFADgIIANAAQgDANgLAJQgLAIgOAAQgKAAgKgGg");
	this.shape_27.setTransform(221.775,7.825);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgVAkQgJgGgGgJQgFgJAAgMQAAgRAMgMQALgMASAAQAJAAAIAEQAIAEAGAGIABgMIAKAAIAABPIgKAAIgBgMQgGAGgIAEQgJAEgIAAQgLAAgKgGgAgUgUQgIAIAAAMQAAAMAIAJQAIAIAMAAQANAAAIgIQAJgJgBgMQABgMgJgIQgJgJgMAAQgLAAgJAJg");
	this.shape_28.setTransform(211.65,7.825);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgFA0IAAhbIggAAIAAgMIBLAAIAAAMIggAAIAABbg");
	this.shape_29.setTransform(203.75,6.625);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgXAGIAAgLIAuAAIAAALg");
	this.shape_30.setTransform(197.4,7.675);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgUAkQgJgGgFgJQgFgJAAgMQAAgMAFgIQAFgKAJgFQAJgGALAAQAMAAAJAGQAKAGAEAJQAFAJAAALIAAAFIhDAAQACALAHAHQAIAGAKAAQAJAAAGgDQAHgEADgHIANAAQgFANgKAHQgKAHgNAAQgKAAgKgGgAgRgXQgHAGgDALIA3AAQgCgKgIgHQgHgGgLAAQgKAAgHAGg");
	this.shape_31.setTransform(189.375,7.825);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgFA2IAAhrIALAAIAABrg");
	this.shape_32.setTransform(182.825,6.375);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AAQAwQgNAAgGgHQgIgIAAgNIAAgnIgOAAIAAgDIAYgZIABAAIAAAQIAZAAIAAAMIgZAAIAAAnQABAIAEAEQAFAFAHAAIAJAAIAAALg");
	this.shape_33.setTransform(177.9,6.975);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AAQAwQgNAAgGgHQgIgIAAgNIAAgnIgOAAIAAgDIAZgZIAAAAIAAAQIAaAAIAAAMIgaAAIAAAnQABAIAEAEQAFAFAHAAIAJAAIAAALg");
	this.shape_34.setTransform(172.05,6.975);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgVAkQgJgGgGgJQgFgJAAgMQAAgRAMgMQALgMASAAQAKAAAHAEQAJAEAEAGIACgMIAKAAIAABPIgKAAIgCgMQgEAGgJAEQgJAEgIAAQgLAAgKgGgAgUgUQgJAIABAMQgBAMAJAJQAIAIAMAAQANAAAIgIQAIgJAAgMQAAgMgIgIQgJgJgMAAQgLAAgJAJg");
	this.shape_35.setTransform(163.75,7.825);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgUAkQgJgGgFgJQgFgKAAgLQAAgLAFgJQAFgKAJgFQAJgGALAAQAMAAAKAGQAIAGAFAJQAGAJAAALIgBAFIhDAAQACALAHAHQAJAGAJAAQAJAAAGgDQAGgEAEgHIAOAAQgGANgKAHQgKAHgNAAQgKAAgKgGgAgRgXQgHAGgDALIA3AAQgCgLgIgGQgHgGgLAAQgKAAgHAGg");
	this.shape_36.setTransform(154.25,7.825);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgaAsQgKgJAAgPIANAAQAAAJAHAGQAGAFALAAQAKAAAGgFQAHgEAAgIIgBgEIgBgDIgCgDIgCgCIgHgDIgIgDIgEgBIgTgEQgMgGgCgMIAAgFQAAgOAJgHQAJgIAQAAQAPAAAKAIQAJAJAAAOIgNAAQAAgIgGgGQgFgFgKAAQgJAAgGAFQgGAEAAAHIAAAFIACADIADADIAEACIAFACIAdAIQANAFACAMIAAAGQAAAKgFAHQgEAHgJAEQgJADgJAAQgQAAgLgJg");
	this.shape_37.setTransform(145.175,6.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,259.1,49.6);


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
	this.shape.graphics.f("#FFFFFF").s().p("AguAsIAAhYIBdAAIAABYg");
	this.shape.setTransform(269.25,135.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AiTDOIAAhWIAaAAQAZAAALgFQAOgGAIgMQAGgKAIgUIh7kQIBuAAIBACsIA8isIBvAAIiAEeQgVAxgVAZQgVAbgbAMQgbAMgqAAg");
	this.shape_1.setTransform(248,130.225);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgyDLIAAmVIBlAAIAAGVg");
	this.shape_2.setTransform(222.3,119.225);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Ag7DRIAAjWIgzAAIgBhPIA1AAIAAgcQAAggAMgWQAKgUAVgMQAWgKAgAAIBIAAIAABOIgqAAQgIgBgJAEQgGACgEAIQgDAHAAAKIAAAQIBIAAIAABPIhEAAIAADWg");
	this.shape_3.setTransform(202.35,118.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAuCaIAAimQAAgagLgOQgLgOgVAAQgNAAgLAHQgLAHgHANQgGANAAAQIAACkIhnAAIAAkpIBKAAIALAdQANgPARgJQAbgPAjAAQAjAAAbAQQAbAQAQAdQAPAcAAAlIAAC1g");
	this.shape_4.setTransform(160.825,124.075);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhVCKQgmgUgVglQgVgkAAgtQAAgtAVgkQAUgjAngWQAngUAuAAQAwAAAmAUQAnAVAUAkQAVAjAAAsQAAAIgCASIjnAAQACALAFAJQAIASAQAJQAPAKAVAAQAUAAAQgIQARgJAIgOIBhAAQgQAygqAeQgrAdg5AAQguAAgngVgAgkhHQgRAKgHASQgEAHgCAIICEAAQgCgLgFgJQgJgPgPgJQgQgIgTAAQgUAAgQAJg");
	this.shape_5.setTransform(124.85,124.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAuDLIAAioQABgagLgNQgLgOgWAAQgNAAgMAHQgKAHgHANQgGANAAAPIAACmIhnAAIAAmVIBnAAIAAB+QAIgHAKgFQAbgRAfAAQAkAAAaARQAcARAOAdQAOAcAAAnIAACyg");
	this.shape_6.setTransform(89.05,119.225);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ag1DBIAAkkIhsAAIAAhdIFDAAIAABdIhsAAIAAEkg");
	this.shape_7.setTransform(54.05,120.175);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgvAtIAAhZIBfAAIAABZg");
	this.shape_8.setTransform(453.25,73.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhVCKQgmgUgVglQgVgkAAgtQAAgtAVgkQAWgkAlgVQAlgUAwAAQAxAAAlAUQAnAVAUAkQAVAjAAAsQAAAIgCARIjnAAQACALAEAKQAJASAPAJQAQAKAVAAQAUgBAQgHQAQgIAJgQIBiAAQgRAzgqAeQgqAdg6AAQgvAAgmgVgAglhHQgQALgIARIgFAPICEAAQgCgLgFgJQgIgPgQgJQgQgIgTAAQgUAAgRAJg");
	this.shape_9.setTransform(428.025,62.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AhTCLQgmgVgVgjQgVglAAguQAAguAVgkQAVgkAmgTQAmgUAxAAQAqAAAiAQQAiARAWAeQAWAeAFAmIhjAAQgGgUgRgKQgQgMgVAAQgSAAgQAJQgOAHgIARQgJAPAAAUQAAAVAJAPQAIARAOAHQAQAJASAAQAWAAAQgMQARgNAGgUIBjAAQgGAogVAfQgYAeghAQQgiARgqABQgxgBgmgTg");
	this.shape_10.setTransform(392.4,62.9);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgyDVIAAkpIBlAAIAAEpgAgyh9IAAhXIBlAAIAABXg");
	this.shape_11.setTransform(366.2,56.475);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AA9CVIg9iNIg6CNIhUAAIhgkpIBuAAIAqCgIBIifIAcAAIBLChIAriiIBsAAIhgEpg");
	this.shape_12.setTransform(333.7,62.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAsDBQgwAAgcgcQgcgdAAgxIAAhwIg2AAIAAgZICDiOIAWAAIAABYIBKAAIAABPIhIAAIAABeQAAAQAJAJQAKAJAQAAIAnAAIAABag");
	this.shape_13.setTransform(296.55,58.475);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAsDBQgvAAgdgcQgcgdAAgxIAAhwIg2AAIAAgZICEiOIAVAAIAABYIBLAAIAABPIhJAAIAABeQAAAPAKAKQAJAJAQAAIAnAAIAABag");
	this.shape_14.setTransform(261.075,58.475);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgyDVIAAkpIBlAAIAAEpgAgyh9IAAhXIBlAAIAABXg");
	this.shape_15.setTransform(240.925,56.475);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAeDLIhNiBIAACBIhnAAIAAmVIBnAAIAADiIBLh2IBzAAIhgCNIBoCcg");
	this.shape_16.setTransform(206.325,57.475);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AhTCLQgkgVgXgjQgVglAAguQAAguAVgkQAXglAkgSQAmgUAxAAQAqAAAiAQQAjARAVAeQAWAeAFAmIhjAAQgFgTgSgLQgQgMgVAAQgSAAgQAJQgOAHgIARQgJAQAAATQAAAUAJAQQAIARAOAHQAQAJASAAQAWAAAQgMQARgNAGgUIBjAAQgFAngWAgQgYAeghAQQgiARgqABQgxgBgmgTg");
	this.shape_17.setTransform(170.55,62.9);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AhVCKQgmgVgUgkQgWglAAgsQAAgsAWglQAUgkAmgVQAmgUAvAAQAxAAAlAUQAmAVAVAkQAVAjAAAsQAAALgCAOIjnAAQADAMAEAJQAJASAPAJQAPAKAVAAQAVgBAPgHQAQgHAIgRIBjAAQgRAzgqAeQgrAdg5AAQguAAgngVgAgkhHQgQAKgIASQgDAHgCAIICDAAQgCgLgFgJQgJgPgPgJQgPgIgUAAQgUAAgQAJg");
	this.shape_18.setTransform(134.75,62.85);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AAvDLIAAioQAAgZgMgOQgLgOgUAAQgOAAgMAIQgLAHgGAMQgGAMgBAQIAACmIhmAAIAAmVIBmAAIAAB+QAJgHAKgFQAbgQAgAAQAiAAAbAQQAbAQAOAeQAPAcAAAoIAACxg");
	this.shape_19.setTransform(99,57.475);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AhnCwQgugZgcgvQgbguAAg6QAAg5AbguQAbguAvgaQAxgbA6AAQAzAAArAVQAqAUAcAmQAcAlAIAxIhtAAQgLgegYgSQgYgSggAAQgcAAgVANQgWANgMAYQgMAYAAAdQAAAeAMAYQAMAYAWANQAWANAbAAQAiAAAYgTQAZgUAIggIBuAAQgHAzgcAmQgbAmgrAVQgqAWg2AAQg6AAgxgbg");
	this.shape_20.setTransform(59.125,58.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(37.9,35.2,420.1,115.60000000000001);


(lib.FLAKE = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#5F9B3B").s().p("AgHAsIAIgLIgIgeIgHACIAAACQAAABAAAAQAAAAAAAAQgBAAAAgBQAAAAgBgBIgbARQAAgGAAgBIALgKIgBgFQAAAAAAAAQAAgBAAAAQAAAAAAAAQAAAAAAAAIABgBIABAAIADAEIAGgGIgDgIQACgCAEAAIACAGIAFgFIgFgXQgCgHAEgGQAGADADAJIAGAUIAHADIgCgGQAAgBAAAAQAAAAAAAAQABAAAAAAQAAgBABAAIADAAQACADAAAGIAJACIgBgEIACgBIACAAIACAGIAOAEQACAAADAFIgRAAIgPgBIgCABQAAAAAAAAQAAAAAAAAQAAAAgBAAQAAAAgBAAQgCgBgEABQAGAUABALIALAEQAEABAAAEIgQgBIAAAFIgDgEIgNAJQAAgBAAgBQAAgBAAAAQAAgBAAAAQAAAAAAgBg");
	this.shape.setTransform(2.75,8.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5F9B3B").s().p("AgFAoIgEgOQgEAAgCgBIAAgCIAAgCIAFABIgCgJQgGAAgDgCQAAAAAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAAAAAIAGABIgCgHIgUgFQgJgCgDgHQAFgEAHABIAXAFIAGgFIgGgCIAAgDIABgCQAEgBAFADIAFgHIgDgBIAAgDQABgCAFADIAJgKQAEgDAEABIgJAPIABACIgDAAIgFAKIABADQAAAAAAAAQAAAAAAAAQgBABAAAAQgBAAAAAAIgCAGIAeAIIALgHQAAAAABAAQAAAAABAAQAAAAABAAQABAAABABIgIALIADADIgEABIAAAQIgEgCIgFgOQgLgBgUgFIAAAGIAAACIgBACIABALIAAABIAAADIAAAQIgBAAQgDAAgBgFg");
	this.shape_1.setTransform(8.825,2.6842);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5F9B3B").s().p("AgXAbIgEABIACgEIgOgHIABgCIADgBIANACIAWgXQgEgEgEAAIAAgCIgJgGIgCAAIgBgCIgPgIQACgDAFABIANAEIAFgFIACADIgDADIAJADIAFgGQAAgBAAAAQAAAAABABQAAAAAAAAQABAAAAABQABAAAAAAQAAABABAAQAAABAAAAQAAAAAAABIgEAEIAIACIAOgOQAHgHAIABQABAHgGAHIgPAPIACAHIAEgDIADABIAAADQgBACgFACIADAJIADgCIACAAIABACQgBACgEADIAEAPQABADgDADIgIgQIgCAAIAAgCIgFgKIgDgBQAAgDgEgEQgMAOgKAHIADAOIgDAFg");
	this.shape_2.setTransform(-6.7672,6.9983);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#5F9B3B").s().p("AA5BDQgIgEgGgGIgZgZIgOAEIAIAJIgGAGQgHgFgDgHIgPAFIADAEQABABAAAAQAAAAAAABQAAAAAAABQAAABgBAAIgCABIgCAAIgHgHIgaAHQgEACgGgHIAFgCIAVgLIAAgEIAEACIATgLIgCgDQAAAAAAAAQAAgBAAAAQAAAAAAAAQABAAAAAAIAEACIAJgJQgVgRgQgWIgYAFIgGgFIAWgNIgCgHIAHACIAMgXIAFAGIgEAZQAYARAQASIAIgJIgCgEIAEABIALgSIgBgDIADgBIALgVIACgGQAFAHAAADIgGAaIAGAIQABABAAAAQAAAAAAABQAAAAgBAAQAAABAAAAQgBABAAAAQgBAAAAABQAAAAgBAAQAAAAAAAAIgGgFIgEAQQAHADAEAHQgCAEgEABIgIgHIgEANIAaAaQAFAGAEAJQAEAJgCACIgDABQgDAAgGgDg");
	this.shape_3.setTransform(41.9231,25.7696);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#5F9B3B").s().p("AABBIIABgZIgCgBIACgEIAAgVIgCAAQgBAAAAAAQAAAAAAAAQgBAAABgBQAAAAAAAAIACgCIgCgMQgcAJgYADIgJAXIgHADIAAgaIgHgBIAGgFIgNgWIAIgBIASAOQAfgMAUgEIgEgMIgFAAIAEgDIgLgTIgFAAIACgDIgMgTIgEgFQAIgDADADIATATIALgDQAAAAAAAAQAAABAAAAQABAAAAABQAAAAAAABQAAABAAAAQAAABAAAAQgBABAAAAQAAAAAAAAIgFACIAKAMQAGgEAIgBIADAEQAAAAAAABQAAABAAAAQAAABAAAAQAAABAAAAQgCADgIABIAKAKIAigKQAHgCAJABQAKAAACADQACADgHAGQgIAGgHACIglALIgDANIALgDQACAEAAAEQgHAEgIAAIgEAQIAHgCQAAAAABAAQAAABAAAAQABAAAAABQAAAAAAABQAAABAAAAQAAAAAAABQAAAAgBABQAAAAAAABIgJADIgHAaQgBACgIAEg");
	this.shape_4.setTransform(50.8382,-0.6192);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#5F9B3B").s().p("AAfBLIgTgTIgLADIgBAAIAAgDQAAAAAAgBQAAAAAAgBQAAAAAAAAQAAgBABAAIAFgCIgKgMQgHAGgIAAQgEgFACgEQABgBAJgCIgKgKIgiAKQgHABgJAAQgKgBgCgDQgCgDAIgGQAHgFAHgCIAlgMIADgMIgLACIgDgIQAJgEAHABIAEgQIgHABQAAAAgBAAQAAAAgBgBQAAAAAAgBQAAAAAAgBIAAgBIABgCIAJgEIAHgaQABgCAIgDIgBAFIAAAZIACABIgCADIAAAVIACAAIABACIgCABIACAMQAYgIAcgDIAJgYIAHgDIAAAaIAHACIgGAFIANAVIgIABIgSgOQgbALgYAFIAEAMIAFABIgEACIALATIAFAAIgCADIAMAUIAEAEIgHACIgEgCg");
	this.shape_5.setTransform(-44.9875,24.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5F9B3B").s().p("AgeBMQgCgJACgIIAKglIgKgKIgEALIgIgCQABgKADgFIgLgKIgCAEQAAABgBAAQAAAAAAAAQgBAAgBAAQAAAAgBAAQgBAAAAAAQAAgBgBAAQAAAAAAAAQAAgBAAAAIACgJIgTgTQgCgDABgIIAEADIAVANIADgCIACAFIASAKIABgCIACAAIAAADIALAEQAGgbALgYIgQgUIACgHIAVANIAFgFIABAHIAaABIgDAHIgWAHQgDAdgJAYIAMACIADgCIABACIAWAAIACgCIABACIAdgBQAAAIgFABIgaAHIgDAKQAAABAAAAQgBAAAAABQgBAAAAAAQgBgBgBAAIgBgCIgBgBIABgGIgPAEQABAJgEAFQgBABAAAAQAAAAgBAAQgBAAAAAAQgBAAgBgBQAAAAgBAAQgBAAAAAAQAAgBgBAAQAAAAAAgBQgBgBACgJIgMADIgKAjQgBAHgFAIQgGAHgEABQgDAAgBgJg");
	this.shape_6.setTransform(-22.9321,44.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#5F9B3B").s().p("ABBBBQgJgCgGgFIgfgYIgNAFIAIAIQgBAFgEACQgHgDgEgIIgQAHIAFAEQAAAAAAABQABAAAAABQAAAAAAABQgBAAAAABQAAABgBAAQAAAAgBAAQAAABgBgBQAAAAgBAAIgIgGIgaALQgFgCgFgDIAGgCIATgOIAAgEIAEABIASgNIgBgCQgBgBAAAAQAAAAAAAAQAAgBAAAAQABAAAAAAQABABAAAAQABAAAAAAQABAAAAAAQABAAAAAAIAHgIQgZgTgPgRIgYAIIgGgFIAUgPIgDgHIAHACIAKgZIAFAGIAAAZQAWAMAVATIAHgKIgCgCIABgCIADABIAJgVIgBgBQgBgBAAAAQAAgBgBAAQAAAAABAAQAAAAAAAAIADAAIAKgYIABgEQAGAFAAADIgEAcIAHAHIABACIgBABQAAABgBAAQAAAAgBAAQAAABgBgBQAAAAgBAAIgEgDIgDAQQAHADAGAGIgCAEQgBAAAAABQgBAAAAABQgBAAAAAAQgBAAAAAAIgJgGIgCANIAbAWQAHAFAFAJQAGAIgCAEQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAIgGgBg");
	this.shape_7.setTransform(26.24,42.2318);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#5F9B3B").s().p("AgnBUQgDgCABgKQAAgJADgHIANgiIgJgLIgEAKIgFAAIgEgDQABgIAFgHIgKgLIgDAFQAAAAAAAAQAAABgBAAQAAAAgBAAQAAABgBAAQgBAAAAgBQgBAAAAAAQgBAAAAgBQAAAAAAgBIAEgKIgSgWIABgLIAFAFIATAOIACgBQABgBAAAAQAAAAAAABQAAAAAAABQAAABgBABIATAOIABgCIACAAIgBADIAMAFQAJgbAMgWIgMgVIACgHIAUAQIAFgFIAAAHIAaADIgDAHIgYAGQgFAXgMAbIALAEIAEgDIgBAEIAWACQACAAACgCIAAADIAYACIAHAAQgDAGgDACIgcAEQgEAOgEgEQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAgBIACgFIgRACQgBAKgEAFQAAAAgBAAQAAAAAAAAQgBAAgBAAQAAAAgBAAIgEgDIADgKIgNACIgOAjQgDAIgGAGQgFAFgDAAIgCAAg");
	this.shape_8.setTransform(-0.5083,50.6472);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#5F9B3B").s().p("AgYCQIAcglQgUgvgKgwIgXAHIAAAGIgBACIgCgBIgCgFIglAXQACAEgDADIgDgFIgnAZQgFADgDAFIgBgOQAAgGAEgEIBEhCQgEgCgBgCQgFgOAAgJQAHgEAIAAQAEAFADAPIARgQQACgCgBgDIgPg5QgJggAJgVQABgEADAAQAHgBAKAPQAKAQAEAPIARA+IAZAGQgEgLAAgKQAIgEAHABQAFAIACANQAAADgCAEIBfAYQAEABADAGIAFALIgGgCIg0gCIAAAEQgDgBgCgDIgqgBIAAAFQgEAAgBgFIgYAFQAQAyAEAwIAtARIAEANIgygCIgBANQgDgBgCgEIgEgGIgoAcg");
	this.shape_9.setTransform(9.225,30.1184);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#5F9B3B").s().p("AAjCQQgKgQgEgPIgRg+IgZgGQAFAMAAAJQgIAEgIAAQgFgJgBgNQgBgCADgFIhfgYQgEgBgDgGIgFgLIAFACIA0ACIABgEQACABACADIArABIAAgFQADAAACAFIAYgFQgRg1gEgtIgtgRIgEgNIAyACIABgNQAEACAFAJIApgcIADAOIgdAlQAUAuALAxIAXgHIAAgGIABgCIACACIABAEIAlgXQgBgEACgDIADAFIAogZQAEgDAEgFIABAOQABAGgFAEIhEBCQAEACAAACQAGAMAAALQgHAEgIAAQgEgFgDgPIgRAQQgCACABADIAPA5QAJAggJAVQgBAEgDAAIgCAAQgGAAgKgOg");
	this.shape_10.setTransform(15.2083,59.8861);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#5F9B3B").s().p("AhMBZIgNAFIAEgNIgtgXIALgJIAwAHQATgdAWgXIAbgaIgSgPQgDAFgEgCQAAgBADgFIgkgUIgHADQAAgDACgDIgugZIgGgBQAGgIAJgBQACgBAIADIBWAYIACgGQADgGAFgFQAHgHADACQAGADADAIQgEAHgKAIIAaAHIArgrQAbgbAUgBQADAAACACQACACAAADQgCAXgYAXIgrAtIAHAbIAQgPQAHADAEAJQgFAKgMAHIgFABIAaBaQACAJgFAFIgGAIIgBgGIgZgvIgCACIgEgBIAEgGIgVglIgFAEQgEgEAGgDIgQgSQggAkgZAVIgSAOIAIAtQAAAEgCACIgIAHg");
	this.shape_11.setTransform(-23.2708,23.4958);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#5F9B3B").s().p("AiACDQgCgCAAgDQACgWAYgYIArgtIgHgbIgQAPQgHgDgFgJQAGgKAMgHIAFgBIgahaQgCgIAFgGIAGgIIABAGIAZAvIACgCIADABIgDAGIAVAlIAFgEQAEAEgGADIAPASQAfgiAbgXIASgOIgIgtQgBgDADgDIAIgHIAWAsIANgFQgBAGgEAHIAuAXIgLAJIgwgHQgUAegWAWIgaAaIASAPQAEgFACACQABACgEAEIAlAUIAHgDQAAADgCADIAuAZIAGABQgGAIgJABQgDABgHgDIhXgYQAAAFgBABQgMATgGgDQgGgFgDgGQADgGAKgKIgagGIgrArQgZAagVACIgBAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAg");
	this.shape_12.setTransform(-42.58,43.3542);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#5F9B3B").s().p("AgSCBIgXhaIgEACQgMAAgNgHQgBgJAFgHQAKABALAEIgHgaIg3gPQgbgHgQgOQgFgDgDgGQgFgIATgEQASgCAQAEIBEASIATgTQgNgCgHgFQAAgGACgFQACgFAEABQATAEAFAGIBAhEQAFgEAGAAQAIAAAEABIgGAFIgbAsIAFADQgDACgEAAIgWAjIAEACIACACQAAAAAAABQAAAAAAAAQgBABAAAAQgBAAAAAAIgGgBIgIAWIAiAJQAkALAdAMIAmgdIAOADIgcApQAHAEAEAFIgOACIACArIABAIQgIgCgGgDIgRgtIgggFQgsgKgZgIIgEAXQAFAAAAAEQgBACgEgBIAAApIAEADQAAABAAAAQAAAAAAABQAAAAAAABQABAAAAABIgFAAIACAzIACAHQgQgDgCgMg");
	this.shape_13.setTransform(30.1979,9.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#5F9B3B").s().p("AhLCPIAGgGIAagrIgEgDQACgBAFgBIAVgkIgEgBIgBgCQAAgBAAAAQAAAAABgBQAAAAAAAAQABAAAAAAIAGABIAHgWIghgKQghgIghgPIglAeIgOgEIAcgoQgIgGgDgDIANgCIgCgrIgBgHIAOAEIARAuIAhAEQAtAJAXAJIAFgXQgFgBAAgDQAAgDAFACIAAgqIgEgCQAAAAgBgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIAFABIgDgzQAAgEgCgFQAQAEADAMIAWBaIAEgCQANAAAMAGQABAKgFAGQgHAAgNgEIAHAaIA3APQAbAIAQANQAFADADAGQAFAIgTAEQgSADgQgFIhEgSIgTATQAOADAGAEQAAAGgCAFQgCAFgEgBQgUgEgEgGIhABEQgFAEgGAAIgMgBg");
	this.shape_14.setTransform(60.4521,15.45);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#5F9B3B").s().p("AAGAlIgFgUIgHgCIABAFQAAAAAAABQAAAAAAAAQAAAAgBAAQAAABgBAAQAAAAAAAAQgBAAAAAAQAAAAgBAAQAAAAAAAAQgCgCAAgGIgJgCIAAADIgBACIgCAAIgCgHIgPgEIgDgCIgBgDIAgABIABgCQAAAAAAABQAAAAABAAQAAAAAAAAQABABAAAAQADAAADgCQgFgQgBgNIgMgFQgEgBAAgEIAQABIABgFIADAEIAMgJQABADgBACIgIALIAJAeIAGgCIAAgCIADABIAbgRQABAFgCACIgLAKIACAFIAAABQAAAAAAABQAAAAgBAAQAAAAAAAAQgBAAgBAAIgCgDIgHAFIADAJIgCABIgDAAIgCgGIgGAGIAGAXQACAHgEAFQgHgDgDgJg");
	this.shape_15.setTransform(-2.6969,-8.925);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#5F9B3B").s().p("AgVAtIAJgPIgBgBIACgBIAGgKIgBgDIACAAIACgHIgegIIgLAHIgFAAIAIgMIgDgDIAEgBIAAgQIAEACIAFAOQAMABATAFIABgGIgCgCIACgBIAAgMIgCgBIABgCIgBgRQAFAAABAGIAEANIAGABQAAAAAAAAQABABAAAAQAAAAAAAAQAAABgBAAQAAABAAAAQAAAAAAAAQAAAAAAABQAAAAgBAAIgEAAIACAIIAJACQAAAAAAAAQABABAAAAQAAAAgBABQAAAAAAABQAAAAAAABQAAAAgBAAQAAABAAAAQAAAAAAAAIgHgBIADAHIAUAFQAIACAEAHQgGAFgGgCIgXgFIgHAGIAGABIABADIgCACQgCABgGgDIgGAHIAEABIABACIgBACIgGgBIgJAJQgDACgDAAIgCAAg");
	this.shape_16.setTransform(-8.8,-2.6139);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#5F9B3B").s().p("AgnAoQgBgHAGgGIAQgQIgCgHIgFADQAAAAgBAAQAAAAAAAAQAAAAgBAAQAAgBAAAAQgBgBAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQABgCAFgCIgCgJIgEADIgCgBIAAgCQAAgCAEgCIgEgQQgBgDAEgDIAIAQIABAAIAAACIAGAKIACABQAAADAEAEQALgNALgIIgCgOQAAgBAAAAQAAgBAAAAQABgBAAAAQABgBAAAAIAIANIAEgBIgBAEIANAHQAAAAAAAAQAAAAAAABQAAAAgBAAQAAAAAAABQgBAAAAAAQAAABgBAAQAAAAAAAAQAAAAgBAAIgNgCIgWAXQAFAEADAAIAAACIAJAGIACAAIABACIAPAIQgCADgFgBIgNgDIgFAEQAAAAAAAAQAAAAgBgBQAAAAAAgBQAAAAgBgBIADgDIgJgDIgEAGQAAAAgBABQAAAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBgBAAQAAgBAAAAQAAAAAAgBIAEgEIgIgCIgNAOQgIAGgGAAIgCAAg");
	this.shape_17.setTransform(6.7741,-6.9191);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#5F9B3B").s().p("AAaBAIAEgZQgYgQgQgTIgIAJIACAEIgEgBIgLATIACADQAAAAAAAAQgBAAAAAAQAAAAgBAAQgBAAAAAAIgMAVIgCAGQgFgGAAgEIAHgaIgHgIQgBAAAAAAQAAgBAAAAQAAgBABAAQAAAAAAgBQABgBAAAAQABAAAAgBQAAAAABAAQAAAAAAABIAGAEIAEgQQgHgCgEgHQACgFAEgBIAIAIIAEgOIgagaQgFgGgEgJQgEgJACgCQAEgCAJAEQAIAEAFAGIAaAZIANgEIgIgIIAGgHQAHAFADAHIAQgFIgEgEQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBABAAIACgBIACAAIAHAHIAagHQAEgBAGAHIgEABIgVALIAAAEIgFgCIgSAMIABACIgBABIgDgBIgJAIQAVASAPAVIAYgFIAGAFIgWANIACAHIgHgCIgMAXg");
	this.shape_18.setTransform(-41.9231,-25.7083);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#5F9B3B").s().p("AAfBLIgTgSIgKACQgBAAAAAAQAAAAgBAAQAAgBAAAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQAAAAAAAAQAAgBABAAIAFgCIgKgMQgHAFgHABIgDgFIAAgDQACgDAIgCIgKgKIgiAKQgHACgJAAQgKgBgCgDQgCgDAIgGQAHgFAHgDIAlgKIADgNIgLADIgCgJQAIgEAHAAIAEgPIgGABIgCgBIgBgCQAAgBAAAAQAAgBAAAAQAAgBABAAQAAAAABAAIAJgDIAGgaQABgEAIgDIgBAfIACABIgCADIAAAVIACAAIABACIgCABIACAMQAYgIAcgDIAJgYIAHgCIAAAaIAHABIgGAFIANAWIgIAAIgSgOQgaALgZAFIAEAMIAFABIgDADIALASIAEAAIgCADIAQAYIgHABIgEgBg");
	this.shape_19.setTransform(-50.8211,0.65);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#5F9B3B").s().p("AABBIIABgZIgCgBIACgEIgBgVIgBAAIgBgBIACgCIgCgMQgcAJgZADIgIAXIgHADIAAgaIgHgBIAFgFIgMgWIAHgBIATAOQAfgMAUgEIgEgMIgFAAIADgDIgLgTIgEAAIACgDIgMgTIgEgFQAIgDADADIATATIAKgDQABAAAAAAQAAABAAAAQAAAAABABQAAAAAAABIAAACIgBABIgFACIAKAMQAGgEAIgBIADAEQAAAAAAABQAAABAAAAQAAABAAAAQAAABgBAAQgCADgHABIAKAKIAigKQAHgCAJABQAKAAACADQACADgIAGQgHAGgHACIglALIgDANIALgDQACAEAAAEQgHAEgIAAIgEAQIAGgCQABAAAAAAQAAABABAAQAAAAABABQAAAAAAABQAAABAAAAQAAABAAAAQAAABgBAAQAAAAgBABIgJADIgHAaQAAABAAAAQAAABgBAAQAAABgBAAQAAAAgBABIgFACg");
	this.shape_20.setTransform(45.0211,-24.3192);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#5F9B3B").s().p("AgKBHIgFAGIgBgHIgagBIADgHIAXgIQADgfAIgWIgMgBIgDACIgBgDIgWAAIgCACIgBgBIgdAAQACgIADAAIAagHIADgKIACgBIACAAQAAAAABAAQAAABABAAQAAABAAAAQAAABAAAAIgBAGIAPgEQgBgIAFgHQAAAAAAAAQABgBAAAAQABAAAAABQABAAABAAQAAAAABAAQABABAAAAQABAAAAABQAAAAABABQABADgDAGIANgDIAJgiQACgIAFgHQAFgIAEAAQADAAABAJQACAJgCAIIgJAlIAKAJIADgKQAFAAADACQAAAJgEAGIALAKIACgFQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABABQABAAAAAAQAAAAABAAQAAAAAAAAQAAABAAAAIgCAKIATATQADACgCAJIgEgDIgVgNIgDACIgCgFIgSgKIgBACQAAABgBAAQAAAAAAAAQgBAAAAAAQAAAAAAgBIABgDIgMgEQgGAagKAZIAPATIgCAIg");
	this.shape_21.setTransform(22.9444,-44.25);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#5F9B3B").s().p("AgrA6IAFgcIgIgHQAAAAgBAAQAAgBAAAAQAAAAAAgBQABgBAAAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAABAAIAFADIACgPQgIgDgEgGQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBABgBQAAAAABgBQAAAAAAAAQABgBAAAAQABAAAAAAQAEABAFAFIACgNIgagWQgHgFgGgIQgGgJACgEQACgDAJADQAIACAGAFIAfAYIANgFIgIgIQAAgEAFgDQAHADAEAIIAQgHIgFgEQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIACgBIACAAIAIAGIAagLIAKAFIgGADIgTAOIAAADQAAAAgBgBQgBAAAAAAQgBAAAAAAQgBAAAAABIgSAMIACADIgBABIgEgBIgHAJQAZASAPARIAYgHIAGAEIgUAPIADAHIgHgCIgKAZIgFgFIABgaQgYgMgUgTIgHALIACABIAAABIgBABIgDgBIgJAVIACABIAAACIgDAAIgKAYIgBAEQgGgEAAgEg");
	this.shape_22.setTransform(-26.225,-42.1818);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#5F9B3B").s().p("AgQBEIgFAFIAAgHIgagDIADgHIAYgGQAGgbALgXIgLgEIgEADIABgEIgVgCIgFACIAAgCIgYgDIgHAAIAGgIIAcgEQAEgOAEAEIABAEIgBAFIAQgCQAAgJAFgGQAAAAAAAAQABAAAAAAQABAAABAAQAAAAABAAQAEABAAACIgDALIANgDIAOgjQADgHAGgHQAHgHADACQADACAAAKQgBAJgDAHIgNAiIAJALIAFgKQAAAAAAAAQABAAAAAAQABAAAAAAQABAAABAAIAEADQAAAIgGAHIAKALIADgEQAAgBAAAAQAAAAABgBQAAAAABAAQAAAAABAAIACAAIABACIgEAKIASAWQABAFgCAGIgFgFIgTgOIgCABIgBgBIABgCIgTgOIgBACIgCAAIABgDIgLgFQgMAegKATIAMAVIgCAHg");
	this.shape_23.setTransform(0.5417,-50.5972);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#5F9B3B").s().p("AAjCPQgJgOgFgQIgRg+IgZgHQAFANAAAIQgIAEgIAAQgFgIgBgOQgBgCADgEIhfgYQgCgBgFgGIgFgLIAFACIA0ACIABgFQADABABAEIArABIAAgGQADABACAEIAYgEQgRg1gEgtIgtgRIgEgOIAyADQAAgIACgGIAFAFIADAGIApgbIADAOIgdAlQAUAvALAwIAXgHIAAgGIAAgBIABgBIACABIABAEIAlgWQgBgEACgDIADAFIAogZQAFgEADgFIABAPQABAFgFAFIhEBBQAEADAAACQAGAMAAAKQgIAFgHgBQgEgFgDgPIgRARQgCACABADIAPA4QAJAggJAWIgEAEIgBAAQgHAAgKgPg");
	this.shape_24.setTransform(-9.1917,-30.0436);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#5F9B3B").s().p("AgYCQIAdglQgVgugKgxIgXAHIAAAGIgBACIgBAAIgBgBIgCgEIglAWQACAEgDADIgDgFIgnAZQgFAEgDAEIgBgOQAAgGAEgEIBEhCQgEgCgBgCQgFgNAAgKQAHgEAIABQAEAEADAPIARgQQABgBAAgEIgPg5QgJggAJgVQABgDADgBQAHgBAKAPQAJAOAFARIARA+IAZAGQgEgLAAgJQAHgFAIABQAFAHACAOQAAAEgCADIBfAYQAEABADAGIAFALIgGgCIg0gCIAAAEQgDgBgCgDIgqgBIAAAGQgEgBgBgEIgYAEQAQAyAEAwIAtARIAEANIgygCIgBANQgDgBgCgEIgEgFIgoAbg");
	this.shape_25.setTransform(-15.175,-59.8066);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#5F9B3B").s().p("AiCB+QACgWAYgYIArgtIgHgaIgPAOQgJgDgDgJQAFgIALgJIAGgBIgahaQgCgIAFgGIAGgIIAAAGIAaAwIACgDIAEABIgEAGIAVAlIAFgEQADAFgFACIAQASQAageAfgbIASgNIgIguQAAgCACgEIAHgHIAYAtIAMgFQgBAHgDAGIAtAWIgKAKIgxgHQgSAbgXAYIgbAaIASAPQAFgFABADQADACgGADIAlAUIAHgCQAAADgCACIAuAZIAHABQgHAIgJABIgKgBIhXgZIAAAGQgOATgEgDQgHgEgDgGQADgHAKgJIgagHIgqAsQgZAagWABQgHAAAAgHg");
	this.shape_26.setTransform(23.3,-23.425);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#5F9B3B").s().p("AhMBYIgNAFQACgHADgGIgugWIALgKIAwAHQATgbAXgYIAagaIgSgPQgEAFgCgDQgCgCAFgDIglgVIgHADQAAgDACgCIgugZQgBgBgFAAQAGgIAJgBIAKABIBXAYIABgFQANgTAFADQAGAEAEAGQgFAIgJAIIAaAHIArgsQAZgaAVgBQAIAAgBAHQgCAUgXAaIgsAtIAHAaIAQgOQAIAEAEAIQgGAJgMAIIgFABIAaBaQACAIgFAGIgGAIIAAgGIgZgwIgDADIgDgBIADgHIgVgkIgFAEQgDgFAFgCIgPgSQgcAfgeAaIgSANIAIAuQABADgDADIgHAHg");
	this.shape_27.setTransform(42.5806,-43.275);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#5F9B3B").s().p("AhLCPIAGgGIAbgrIgFgDQADgBAFgBIAVgjIgEgCIgCgCQAAgBABAAQAAAAAAAAQAAgBABAAQAAAAABAAIAFAAIAIgVIghgJQghgJghgPIgmAeIgOgEIAcgoQgIgGgDgDIAOgDIgCgqIgBgHIAOAEIARAtIAhAFQAsAKAYAIIAEgXQgFgBAAgDQAAgCAGACIgBgrIgDgCQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBIAFABIgCgzIgDgIQARADACAMIAXBaIAEgDQANACAMAGQABAJgFAHQgGAAgPgEIAHAYIA3AQQAcAIAPANQAFADADAFQAFAKgTADQgSACgQgEIhEgSIgTATQAOADAGADQAAASgIgCQgTgEgEgGIhBBEQgEAEgHAAQgIABgEgCg");
	this.shape_28.setTransform(-30.1883,-8.95);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#5F9B3B").s().p("AgSCBIgXhaIgEACQgOgBgLgGQgBgJAFgHQAKABALAEIgHgaIg3gPQgbgHgQgOQgGgEgCgFQgFgIATgEQASgCAQAEIBEASIATgTQgNgDgHgEQAAgGACgFQACgFAEABQATAEAFAGIBAhEQAFgEAGAAQAIAAAEABIgGAFIgbAsIAFADQgDACgEAAIgWAjIAEACIACACQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAgBAAIgFgBIgIAWIAiAJQAkALAdAMIAmgdIAOADIgcApQAHAEAEAFIgOACIACArIABAIQgIgCgGgDIgRgtIgggFQgsgKgZgIIgEAXQAFAAAAAFQgBACgEgCIAAApIAEADQAAABAAAAQAAAAAAABQAAAAAAABQABAAAAABIgFAAIACAzIACAHQgQgDgCgMg");
	this.shape_29.setTransform(-60.4021,-15.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.FLAKE, new cjs.Rectangle(-76.4,-75.6,152.9,151.3), null);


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
	this.shape.graphics.f("#14431F").s().p("AgZAYIAAgvIAzAAIAAAvg");
	this.shape.setTransform(263.425,114.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#14431F").s().p("AAYBoQgaABgPgPQgPgQAAgbIAAg8IgeAAIAAgNIBIhNIALAAIAAAuIApAAIAAAsIgnAAIAAAzQAAAIAFAFQAFAFAIAAIAWAAIAAAwg");
	this.shape_1.setTransform(252.275,106.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#14431F").s().p("Ag0BRIAAihIAnAAIAIATQAFgHAJgFQANgHARAAIAPAAIAAAyIgXAAQgKAAgGADQgFAEgFAHQgDAGAAAJIAABSg");
	this.shape_2.setTransform(239.95,108.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#14431F").s().p("AgvBLQgUgKgNgUQgLgUAAgZQAAgYALgUQAMgTAVgMQAVgKAaAAQAaAAAWAKQAVAMALATQAMAUAAAYQAAAZgMAUQgLAUgVAKQgVALgbAAQgaAAgVgLgAgSggQgIAEgFAKQgFAIAAAKQAAALAFAIQAFAJAIAFQAJAEAJAAQALAAAIgEQAIgFAFgJQAFgIAAgLQAAgKgFgIQgFgJgIgFQgJgFgKAAQgJAAgJAFg");
	this.shape_3.setTransform(222.875,108.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#14431F").s().p("AhaBxIAAjcIAnAAIAGAQIAMgKQASgLAWAAQAYAAAUALQATALAKAUQALAUAAAYQAAAZgLATQgLAUgSALQgTALgZAAQgWAAgSgLIgCgCIAABCgAgVg7QgIAEgFAJQgFAJAAALQAAALAEAJQAFAIAJAFQAIAFALAAQALAAAIgFQAIgFAFgIQAFgIAAgMQAAgLgFgJQgGgJgHgEQgJgGgKAAQgKAAgJAGg");
	this.shape_4.setTransform(202.975,111.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#14431F").s().p("Ag1BRIAAihIAoAAIAIATQAFgIAIgEQANgHASAAIAPAAIAAAyIgXAAQgJAAgHADQgGAEgEAHQgDAGAAAJIAABSg");
	this.shape_5.setTransform(186.525,108.625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#14431F").s().p("AgbBzIAAihIA3AAIAAChgAgahDIAAgvIA2AAIAAAvg");
	this.shape_6.setTransform(174.9,105.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#14431F").s().p("AAyBpIgNgiIhLAAIgMAiIg+AAIBUjRIA4AAIBWDRgAgZAcIAyAAIgZhEg");
	this.shape_7.setTransform(159.1,106.25);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#14431F").s().p("AAxBpIgMgiIhLAAIgMAiIg/AAIBUjRIA5AAIBWDRgAgZAcIAyAAIgZhEg");
	this.shape_8.setTransform(131.575,106.25);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#14431F").s().p("AhFBpIAAjRICJAAIAAAwIhPAAIAAAjIBHAAIAAAqIhHAAIAAAkIBRAAIAAAwg");
	this.shape_9.setTransform(112.1,106.25);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#14431F").s().p("AgsBlQgTgIgLgQQgKgPAAgXIA9AAQAAAHADAFQADAFAGACQAGADAFAAQAHAAAFgCQAGgDACgEQADgDAAgGQAAgHgFgFQgEgEgIgCIgTgGQgUgFgPgGQgNgGgKgMQgKgNAAgWQAAgTAKgPQAKgPASgHQARgIAaAAQAYAAARAIQASAIAJAPQAKAOAAAWIg7AAQAAgJgFgGQgGgFgJAAQgJAAgFAFQgGADAAAIQAAAGAFAFQAHAFAFABIATAGQAVAFAOAHQAPAGAKAMQAKANAAAVQAAAWgLAPQgKAQgTAIQgUAIgZAAQgZAAgTgJg");
	this.shape_10.setTransform(93.825,106.275);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#14431F").s().p("AAYBpQgagBgPgPQgPgQAAgaIAAg8IgeAAIAAgOIBHhMIAMAAIAAAvIApAAIAAArIgnAAIAAAyQAAAJAEAFQAGAFAJAAIAUAAIAAAxg");
	this.shape_11.setTransform(310.75,75.3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#14431F").s().p("AgyBLQgTgLgLgTQgLgVAAgYQAAgXALgVQAKgTAUgMQATgKAYAAQAXAAARALIALAHIAGgNIAqAAIAAChIgrAAIgGgNIgKAHQgRALgXAAQgYAAgTgLgAgRghQgIAGgFAIQgFAJAAAKQAAAKAFAKQAFAIAIAGQAJAEAKAAQALAAAIgEQAJgGAFgIQAFgLAAgJQAAgJgFgKQgFgIgJgGQgIgEgLAAQgKAAgJAEg");
	this.shape_12.setTransform(293.375,77.7);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#14431F").s().p("AAaBUIAAhaQAAgPgHgHQgFgIgMAAQgHABgGAEQgHAEgCAGQgEAHAAAJIAABZIg4AAIAAihIApAAIAFAPQAHgIAKgFQAPgIASAAQAUAAAOAJQAPAJAIAQQAIAOAAAVIAABig");
	this.shape_13.setTransform(267.35,77.4);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#14431F").s().p("AgvBLQgUgKgNgUQgLgTAAgaQAAgZALgTQAMgUAVgLQAVgKAaAAQAaAAAVAKQAWALALAUQAMAUAAAYQAAAZgMAUQgLAUgVAKQgVALgbAAQgaAAgVgLgAgSggQgIAEgFAKQgFAIAAAKQAAALAFAIQAFAJAIAFQAJAEAJAAQALAAAIgEQAIgGAFgIQAFgJAAgKQAAgJgFgJQgFgJgIgFQgKgFgJAAQgJAAgJAFg");
	this.shape_14.setTransform(247.575,77.675);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#14431F").s().p("AgzBHQgTgPgCgaIA2AAQAAAIAGAFQAFAFAHAAQAIAAAFgEQAFgEAAgGQAAgGgEgDQgEgDgFgCIgRgDQgQgDgMgEQgLgEgKgKQgJgLABgSQAAgQAJgMQAHgLARgHQAQgGAUAAQAgAAASAOQASAPABAYIg0AAQAAgHgFgFQgEgEgIAAQgHAAgFADQgEAEAAAGQAAAFAEADQADADAGACIAQADQARACANAFQAMAEAJAJQAIALABATQgBARgIAMQgKANgQAGQgPAHgXAAQggAAgTgPg");
	this.shape_15.setTransform(229.5,77.675);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#14431F").s().p("AgyBLQgTgLgLgTQgLgUAAgZQAAgZALgTQAKgTAUgMQATgKAYAAQAXAAARALIAKAIIAHgOIAqAAIAAChIgrAAIgGgNIgKAHQgRALgXAAQgZAAgSgLgAgRghQgJAGgEAIQgFAKAAAJQAAAJAFALQAFAIAIAGQAJAEAKAAQALAAAIgEQAJgGAFgIQAFgLAAgJQAAgJgFgKQgFgIgJgGQgIgEgLAAQgKAAgJAEg");
	this.shape_16.setTransform(210.525,77.7);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#14431F").s().p("AguBLQgVgLgLgUQgLgUAAgYQAAgYALgUQALgSAVgMQAVgLAZAAQAbAAAUALQAVALALATQALASAAAZIgBAOIh9AAQABAGADAFQAEAJAJAGQAIAFALAAQALAAAJgFQAJgEAEgIIA1AAQgJAcgXAPQgWAQggAAQgZAAgVgLgAgTgmQgJAFgEAKIgDAIIBHAAIgEgLQgFgJgIgEQgIgEgLAAQgKAAgJAFg");
	this.shape_17.setTransform(190.775,77.675);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#14431F").s().p("AgzBHQgTgPgBgaIA1AAQABAJAFAEQAFAFAIAAQAHAAAFgEQAGgEAAgGQAAgFgFgEQgDgDgHgCIgQgDQgQgDgMgEQgNgFgHgJQgJgKAAgTQAAgRAJgLQAIgMAQgGQAQgGAUAAQAgAAARAOQATAOABAZIgzAAQgBgHgEgFQgFgEgIAAQgHAAgFADQgEAEAAAGQAAAGAEACQAEADAFACIAQADQAQACAOAFQAMAEAJAJQAJALAAATQgBARgIAMQgKANgQAGQgPAHgWAAQghAAgTgPg");
	this.shape_18.setTransform(172.9,77.675);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#14431F").s().p("AhQBwIAAgvIAPAAQAMAAAIgDQAGgDAFgGQAFgIADgIIhDiUIA8AAIAiBeIAhheIA8AAIhFCbQgLAZgNAPQgLAQgOAFQgPAHgWAAg");
	this.shape_19.setTransform(149.8,80.725);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#14431F").s().p("AgzBHQgTgPgBgaIA1AAQAAAIAFAFQAGAFAHAAQAHAAAGgEQAFgEAAgGQAAgGgEgDQgEgDgGgCIgQgDQgQgDgMgEQgLgEgKgKQgIgLgBgSQAAgQAKgMQAIgLAQgHQAQgGAUAAQAfAAASAOQAUAPAAAYIg0AAQAAgHgFgFQgEgEgIAAQgHAAgFADQgEAEAAAGQAAAFADADQAEADAGACIAQADQAQACAOAFQAMAEAJAJQAJALAAATQAAARgJAMQgKANgQAGQgQAHgWAAQghAAgSgPg");
	this.shape_20.setTransform(133.05,77.675);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#14431F").s().p("AgpBLQgTgKgJgRQgKgQAAgYIAAhbIA3AAIAABbQAAAMAHAIQAGAHALAAQAMAAAGgHQAHgIAAgMIAAhbIA3AAIAABbQAAAYgKAQQgJARgTAKQgSAJgYAAQgXAAgSgJg");
	this.shape_21.setTransform(115.475,77.925);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#14431F").s().p("AggBmIgMgJIgFAOIgqAAIAAjbIA3AAIAABDIAEgCQARgLAXAAQAZAAASAKQAUAMAKATQALASAAAaQAAAZgLATQgLAUgTALQgSALgZAAQgXAAgRgLgAgUgGQgJAFgFAIQgFAIAAAMQAAALAFAIQAFAJAJAFQAIAFALAAQAKAAAIgFQAJgFAFgJQAFgKAAgKQAAgJgFgKQgFgIgJgFQgIgFgKAAQgLAAgIAFg");
	this.shape_22.setTransform(95.975,75.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#14431F").s().p("Ag1BRIAAihIAoAAIAIATQAFgHAIgFQANgHASAAIAPAAIAAAyIgXAAQgJAAgHADQgGAEgDAHQgEAGAAAIIAABTg");
	this.shape_23.setTransform(73.775,77.625);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#14431F").s().p("AgvBLQgVgKgLgUQgMgUAAgZQAAgYAMgUQALgTAVgMQAWgKAZAAQAbAAAVAKQAVALAMAUQALATAAAZQAAAagLATQgNAUgUAKQgUALgcAAQgZAAgWgLgAgSggQgIAFgFAJQgFAJAAAJQAAAKAFAJQAFAIAIAGQAJAEAJAAQALAAAIgEQAJgGAEgIQAFgIAAgLQAAgKgFgIQgEgJgJgFQgKgFgJAAQgJAAgJAFg");
	this.shape_24.setTransform(56.675,77.675);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#14431F").s().p("AggByIAAh0IgbAAIAAgrIAcAAIAAgPQAAgSAGgMQAHgLALgGQAKgFASAAIAnAAIAAAqIgWAAQgGAAgEABQgFADgBADQgBAEAAAFIAAAJIAnAAIAAArIglAAIAAB0g");
	this.shape_25.setTransform(40.7,74.4);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#14431F").s().p("Ag0BHQgSgPgCgaIA2AAQAAAIAGAFQAFAFAHAAQAIAAAFgEQAFgEAAgGQAAgGgEgDQgEgDgFgCIgQgDQgRgDgMgEQgMgEgJgKQgJgLAAgSQABgQAIgMQAIgLARgHQAQgGAUAAQAfAAATAOQASAPABAYIg0AAQAAgHgFgFQgEgEgIAAQgHAAgEADQgGAEAAAGQAAAFAFADQADADAHACIAPADQAQACAOAFQAMAEAIAJQAKALgBATQABARgKAMQgJANgQAGQgQAHgWAAQggAAgUgPg");
	this.shape_26.setTransform(321.9,46.675);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#14431F").s().p("AhaBxIAAjcIAnAAIAGAPIAMgJQASgLAWAAQAYAAAUALQATALAKAUQALATAAAZQAAAagLASQgLAUgSALQgTALgZAAQgWAAgSgLIgCgCIAABCgAgVg7QgIAEgFAJQgFAJAAALQAAAMAFAIQAEAIAJAFQAIAFAMAAQAKAAAIgFQAJgFAEgIQAFgIAAgMQAAgLgFgJQgFgJgIgEQgJgGgJAAQgLAAgJAGg");
	this.shape_27.setTransform(303.975,49.325);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#14431F").s().p("AgbBzIAAihIA3AAIAAChgAgbhDIAAgvIA3AAIAAAvg");
	this.shape_28.setTransform(288.6,43.2);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#14431F").s().p("AAYBoQgaAAgPgOQgPgQAAgbIAAg9IgeAAIAAgMIBIhOIALAAIAAAvIApAAIAAArIgnAAIAAA0QAAAIAFAFQAFAFAIAAIAWAAIAAAwg");
	this.shape_29.setTransform(277.025,44.3);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#14431F").s().p("AgbBuIAAjbIA3AAIAADbg");
	this.shape_30.setTransform(260.325,43.75);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#14431F").s().p("AguBLQgVgLgLgUQgLgTAAgZQAAgZALgTQALgSAVgMQAUgLAaAAQAaAAAVALQAVALALATQALATAAAYIgBAOIh9AAIADALQAGAKAIAFQAIAFALAAQALAAAJgFQAJgFAEgHIA1AAQgJAcgXAPQgWAQggAAQgaAAgUgLgAgTgmQgIAEgGALIgDAIIBIAAQgBgGgDgFQgFgIgIgFQgIgEgLAAQgKAAgJAFg");
	this.shape_31.setTransform(246.075,46.675);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#14431F").s().p("AgYBRIhEihIA+AAIAfBiIAfhiIA9AAIhEChg");
	this.shape_32.setTransform(227.725,46.65);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#14431F").s().p("AgyBLQgTgLgLgUQgLgSAAgaQAAgZALgTQAKgTAUgLQATgLAYAAQAXAAARALIALAIIAGgPIAqAAIAAChIgrAAIgGgMIgKAHQgRALgXAAQgZAAgSgLgAgRggQgJAFgEAIQgFAKAAAJQAAAKAFAKQAFAIAIAFQAJAFAKABQALgBAIgFQAJgFAFgIQAFgKAAgKQAAgJgFgKQgFgIgJgFQgIgGgLAAQgKAAgJAGg");
	this.shape_33.setTransform(207.525,46.7);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#14431F").s().p("Ag1BRIAAihIAoAAIAIATQAGgHAIgFQAMgHASAAIAPAAIAAAyIgXAAQgKAAgFADQgHAEgDAHQgEAGAAAJIAABSg");
	this.shape_34.setTransform(192.175,46.625);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#14431F").s().p("AAYBoQgaAAgPgOQgPgQAAgbIAAg9IgeAAIAAgMIBIhOIALAAIAAAvIApAAIAAArIgnAAIAAA0QAAAIAFAFQAFAFAIAAIAWAAIAAAwg");
	this.shape_35.setTransform(178.025,44.3);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#14431F").s().p("AgtBLQgVgKgMgVQgLgUAAgYQAAgYALgUQAMgTAVgLQATgLAaAAQAaAAAVALQAVAMALASQAMATAAAYIgCAOIh9AAIADALQAFAJAJAGQAHAFAMAAQAKAAAJgFQAKgEAEgIIA2AAQgJAbgXAQQgXAQggAAQgaAAgTgLgAgTgmQgJAFgFAKIgCAIIBHAAQgBgGgDgFQgEgIgJgFQgIgEgLAAQgLAAgIAFg");
	this.shape_36.setTransform(156.1,46.675);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#14431F").s().p("Ag0BRIAAihIAnAAIAIATQAFgHAJgFQANgHARAAIAPAAIAAAyIgXAAQgKAAgGADQgFAEgFAHQgDAGAAAJIAABSg");
	this.shape_37.setTransform(140.95,46.625);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#14431F").s().p("AgvBLQgUgKgNgUQgLgUAAgZQAAgYALgUQAMgTAVgMQAVgKAaAAQAaAAAWAKQAVAMALATQAMAUAAAYQAAAZgMAUQgLAUgVAKQgVALgbAAQgaAAgVgLgAgSggQgIAEgFAKQgFAIAAAKQAAALAFAIQAFAJAIAFQAJAEAJAAQALAAAIgEQAIgFAFgJQAFgIAAgLQAAgKgFgIQgFgJgIgFQgJgFgKAAQgJAAgJAFg");
	this.shape_38.setTransform(123.875,46.675);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#14431F").s().p("ABGBTIAAhdQAAgOgFgGQgFgGgKAAQgHAAgFADQgFADgDAIQgDAHAAAHIAABbIg1AAIAAhdQAAgNgGgHQgEgGgKAAQgHAAgFADQgFAEgDAHQgDAHAAAIIAABaIg4AAIAAihIAoAAIAGARQAIgIAJgFQAOgJARABQASgBANAJQAJAGAHAKQAIgKALgGQAOgJASABQASgBANAJQAOAIAGAOQAIAPAAATIAABlg");
	this.shape_39.setTransform(99.775,46.4);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#14431F").s().p("AAYBoQgZAAgQgOQgPgQAAgbIAAg9IgeAAIAAgMIBHhOIAMAAIAAAvIApAAIAAArIgoAAIAAA0QAAAHAFAGQAFAFAJAAIAWAAIAAAwg");
	this.shape_40.setTransform(72.025,44.3);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#14431F").s().p("AguBLQgVgLgLgUQgLgTAAgZQAAgZALgTQALgSAVgMQAUgLAaAAQAaAAAVALQAVALALATQALATAAAYIgBAOIh9AAIADALQAGAKAIAFQAIAFALAAQALAAAJgFQAJgFAEgHIA1AAQgJAcgXAPQgWAQggAAQgaAAgUgLgAgTgmQgIAEgGALIgDAIIBIAAQgBgGgDgFQgFgIgIgFQgIgEgLAAQgKAAgJAFg");
	this.shape_41.setTransform(56.025,46.675);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#14431F").s().p("Ag5BgQgagOgOgZQgPgZAAggQAAgfAPgZQAOgZAagOQAbgOAfAAQAbAAAYAKQAXAMAQASQAQAUADAYIg9AAQgCgIgJgIQgGgHgLgEQgJgDgLAAQgQAAgLAHQgNAHgGANQgHANAAAPQAAAQAHANQAGANANAHQAMAIAPAAQANAAALgFQAJgEAIgIQAFgGACgHIg2AAIAAghIB1AAQAAAigOAaQgNAbgaAPQgaAOggAAQghAAgZgOg");
	this.shape_42.setTransform(34.15,44.275);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f().s("#FFFFFF").ss(2).p("ATsLhMgnXAAAQjKAAiQiQQiQiQAAjKIAAnsQAAjKCQiQQCQiQDKAAMAnXAAAQDKAACQCQQCQCQAADKIAAHsQAADKiQCQQiQCQjKAAg");
	this.shape_43.setTransform(175.975,74.6);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#C5FB50").s().p("AzrLgQjKABiQiRQiQiPAAjKIAAnsQAAjLCQiPQCQiQDKAAMAnXAAAQDKAACQCQQCQCPAADLIAAHsQAADKiQCPQiQCRjKgBg");
	this.shape_44.setTransform(175.975,74.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,352,149.3);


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


(lib.TIPS = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.TIPSai("synched",0);
	this.instance.setTransform(0.05,0.05,0.5,0.5,0,0,0,266.1,105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.TIPS, new cjs.Rectangle(-133,-52.5,266,75), null);


(lib.SNOW = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_239 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(239).call(this.frame_239).wait(1));

	// REV_copy_copy_copy_copy_copy_copy_copy_copy
	this.instance = new lib.FLAKE();
	this.instance.setTransform(109.05,589.75,0.4255,0.4255,24.9918,0,0,0.2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:0.1,regY:-0.8,scaleX:0.4254,scaleY:0.4254,rotation:-414.001,y:589.7},239).wait(1));

	// REV_copy_copy_copy_copy_copy_copy_copy
	this.instance_1 = new lib.FLAKE();
	this.instance_1.setTransform(-135.85,527.05,0.3299,0.3299,24.9932,0,0,0.2,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:-0.5,scaleX:0.3298,scaleY:0.3298,rotation:-414.0001,y:527},239).wait(1));

	// REV_copy_copy_copy_copy_copy_copy
	this.instance_2 = new lib.FLAKE();
	this.instance_2.setTransform(-41.7,337,0.2945,0.2945,24.9945,0,0,0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:-0.5,rotation:-414.0006,y:337.05},239).wait(1));

	// REV_copy_copy_copy_copy_copy
	this.instance_3 = new lib.FLAKE();
	this.instance_3.setTransform(119.55,133.15,0.4992,0.4992,24.9938,0,0,0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:-0.2,regY:-0.8,rotation:-414.001,x:119.6},239).wait(1));

	// REV_copy_copy_copy_copy
	this.instance_4 = new lib.FLAKE();
	this.instance_4.setTransform(-132,9.85,0.4267,0.4267,24.9962,0,0,0.1,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:-0.1,regY:-0.6,rotation:-414.0002},239).wait(1));

	// REV_copy_copy_copy
	this.instance_5 = new lib.FLAKE();
	this.instance_5.setTransform(53.35,-52.2,0.1994,0.1994,24.9944,0,0,0.1,-0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:-0.6,regY:-0.8,rotation:-413.9984},239).wait(1));

	// REV_copy_copy
	this.instance_6 = new lib.FLAKE();
	this.instance_6.setTransform(149.8,-185.35,0.2557,0.2557,24.9944,0,0,0.1,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:-0.3,regY:-0.8,scaleX:0.2556,scaleY:0.2556,rotation:-413.9968,x:149.85},239).wait(1));

	// REV_copy
	this.instance_7 = new lib.FLAKE();
	this.instance_7.setTransform(93.95,-583.5,0.5114,0.5114,24.9944,0,0,-0.1,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:-0.2,regY:-0.6,scaleX:0.5113,scaleY:0.5113,rotation:-414.0015,x:94},239).wait(1));

	// REV
	this.instance_8 = new lib.FLAKE();
	this.instance_8.setTransform(-81.05,-459.55,0.2779,0.2779,24.9948,0,0,-0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:0.1,regY:-0.5,scaleX:0.2778,scaleY:0.2778,rotation:-413.9974,x:-81},239).wait(1));

	// flake_copy_copy_copy_copy_copy_copy_copy
	this.instance_9 = new lib.FLAKE();
	this.instance_9.setTransform(53.95,547.05,0.2779,0.2779,24.9948,0,0,-0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:-0.4,rotation:204.9962,x:54},239).wait(1));

	// flake_copy_copy_copy_copy_copy_copy
	this.instance_10 = new lib.FLAKE();
	this.instance_10.setTransform(150.05,417,0.3563,0.3563,24.9958,0,0,-0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:0,regY:-0.3,rotation:204.9979,x:150},239).wait(1));

	// flake_copy_copy_copy_copy_copy
	this.instance_11 = new lib.FLAKE();
	this.instance_11.setTransform(-82,142.95,0.3563,0.3563,24.9958,0,0,-0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regX:0,regY:-0.3,rotation:204.9979,x:-82.05},239).wait(1));

	// flake_copy_copy_copy_copy
	this.instance_12 = new lib.FLAKE();
	this.instance_12.setTransform(100.05,-11.1,0.3563,0.3563,24.9958,0,0,-0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({regX:0,regY:-0.3,rotation:204.9979,x:100},239).wait(1));

	// flake_copy_copy_copy
	this.instance_13 = new lib.FLAKE();
	this.instance_13.setTransform(-131.45,-69.35,0.3563,0.3563,24.9958,0,0,-0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({regX:0,regY:-0.3,rotation:204.9979,x:-131.5},239).wait(1));

	// flake_copy_copy
	this.instance_14 = new lib.FLAKE();
	this.instance_14.setTransform(-134.65,-590.65,0.4399,0.4399,24.998,0,0,-0.1,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({regY:-0.2,rotation:204.9989,y:-590.7},239).wait(1));

	// flake_copy
	this.instance_15 = new lib.FLAKE();
	this.instance_15.setTransform(118.45,-465.7,0.5099,0.5099,49.0297,0,0,-0.1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({regX:0.1,regY:-0.4,rotation:229.0007,x:118.4},239).wait(1));

	// flake
	this.instance_16 = new lib.FLAKE();
	this.instance_16.setTransform(-39.7,-262.7,0.2815,0.2815,24.997,0,0,-0.3,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({regX:-0.6,regY:-0.7,scaleX:0.224,scaleY:0.224,rotation:204.999},239).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-169.5,-626.4,347.8,1251.4);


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

}).prototype = getMCSymbolPrototype(lib.HEAD, new cjs.Rectangle(19,17.6,210,57.800000000000004), null);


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
	this.instance.setTransform(7.85,-32,0.5,0.5,0,0,0,154.2,28.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CTA, new cjs.Rectangle(-69.7,-46.7,177,75.7), null);


// stage content:
(lib.SEADisplaytips728x90 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [239];
	// timeline functions:
	this.frame_239 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(239).call(this.frame_239).wait(1));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#171717").ss(1,1,1).p("Eg4ygG8MBxlAAAIAAN5MhxlAAAg");
	this.shape.setTransform(364,45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(240));

	// TIPS
	this.instance = new lib.TIPS();
	this.instance.setTransform(518,136.9,1,1,0,0,0,120,76.9);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({_off:false},0).to({alpha:1},12,cjs.Ease.quadOut).wait(199));

	// CTA
	this.instance_1 = new lib.CTA();
	this.instance_1.setTransform(114.05,53.95);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({_off:false},0).to({scaleX:1.15,scaleY:1.15,y:55.25},3,cjs.Ease.quadOut).to({scaleX:1,scaleY:1,y:53.95},4,cjs.Ease.quadOut).wait(174));

	// LOGO
	this.instance_2 = new lib.LOGOai("synched",0);
	this.instance_2.setTransform(649.25,48.15,0.5,0.5,0,0,0,162.5,31.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(240));

	// HEAD
	this.instance_3 = new lib.HEAD();
	this.instance_3.setTransform(80,76.9,1,1,0,0,0,120,76.9);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({x:120,alpha:1},12,cjs.Ease.quadOut).wait(39).to({alpha:0},7).to({_off:true},1).wait(180));

	// SNOW
	this.instance_4 = new lib.SNOW();
	this.instance_4.setTransform(363.3,-22.35,0.61,0.61,89.9957);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({y:122.4},239).wait(1));

	// BKGD
	this.instance_5 = new lib.BKGD();
	this.instance_5.setTransform(364,45,2.4267,0.15,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(240));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(343,-79.4,402.29999999999995,679.4);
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