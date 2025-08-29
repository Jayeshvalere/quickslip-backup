import React from "react";
import * as Animatable from "react-native-animatable";

interface AnimatProps {
  children: React.ReactNode;
  animation?: string;
  iterationCount?: number;
  direction?: "normal" | "reverse" | "alternate";
  iterationDelay?: number;
  duration?: number;
  style?: object | null;
}

const AnimatText: React.FC<AnimatProps> = (props) => {
  return <Animatable.Text {...props}>{props.children}</Animatable.Text>;
};

const AnimatView: React.FC<AnimatProps> = (props) => {
  return <Animatable.View {...props}>{props.children}</Animatable.View>;
};

const seekers = {
  bounce: "bounce",
  flash: "flash",
  jello: "jello",
  pulse: "pulse",
  rotate: "rotate",
  rubberBand: "rubberBand",
  shake: "shake",
  swing: "swing",
  tada: "tada",
  wobble: "wobble",
};

const bounce = {
  bounceIn: "bounceIn",
  bounceInDown: "bounceInDown",
  bounceInUp: "bounceInUp",
  bounceInLeft: "bounceInLeft",
  bounceInRight: "bounceInRight",
  bounceOut: "bounceOut",
  bounceOutDown: "bounceOutDown",
  bounceOutUp: "bounceOutUp",
  bounceOutLeft: "bounceOutLeft",
  bounceOutRight: "bounceOutRight",
};

const fade = {
  fadeIn: "fadeIn",
  fadeInDown: "fadeInDown",
  fadeInDownBig: "fadeInDownBig",
  fadeInUp: "fadeInUp",
  fadeInUpBig: "fadeInUpBig",
  fadeInLeft: "fadeInLeft",
  fadeInLeftBig: "fadeInLeftBig",
  fadeInRight: "fadeInRight",
  fadeInRightBig: "fadeInRightBig",
  fadeOut: "fadeOut",
  fadeOutDown: "fadeOutDown",
  fadeOutDownBig: "fadeOutDownBig",
  fadeOutUp: "fadeOutUp",
  fadeOutUpBig: "fadeOutUpBig",
  fadeOutLeft: "fadeOutLeft",
  fadeOutLeftBig: "fadeOutLeftBig",
  fadeOutRight: "fadeOutRight",
  fadeOutRightBig: "fadeOutRightBig",
};

const flip = {
  flipInX: "flipInX",
  flipInY: "flipInY",
  flipOutX: "flipOutX",
  flipOutY: "flipOutY",
};

const lightspeed = {
  lightSpeedIn: "lightSpeedIn",
  lightSpeedOut: "lightSpeedOut",
};

const slide = {
  slideInDown: "slideInDown",
  slideInUp: "slideInUp",
  slideInLeft: "slideInLeft",
  slideInRight: "slideInRight",
  slideOutDown: "slideOutDown",
  slideOutUp: "slideOutUp",
  slideOutLeft: "slideOutLeft",
  slideOutRight: "slideOutRight",
};

const zoom = {
  zoomIn: "zoomIn",
  zoomInDown: "zoomInDown",
  zoomInUp: "zoomInUp",
  zoomInLeft: "zoomInLeft",
  zoomInRight: "zoomInRight",
  zoomOut: "zoomOut",
  zoomOutDown: "zoomOutDown",
  zoomOutUp: "zoomOutUp",
  zoomOutLeft: "zoomOutLeft",
  zoomOutRight: "zoomOutRight",
};

export {
  AnimatText,
  seekers,
  bounce,
  fade,
  flip,
  lightspeed,
  slide,
  zoom,
  AnimatView,
};
