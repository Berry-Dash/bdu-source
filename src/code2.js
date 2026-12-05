gdjs.title_32officialCode = {};
gdjs.title_32officialCode.localVariables = [];
gdjs.title_32officialCode.idToCallbackMap = new Map();
gdjs.title_32officialCode.GDtitleTextObjects1= [];
gdjs.title_32officialCode.GDtitleTextObjects2= [];
gdjs.title_32officialCode.GDplayButtonObjects1= [];
gdjs.title_32officialCode.GDplayButtonObjects2= [];
gdjs.title_32officialCode.GDsettingsObjects1= [];
gdjs.title_32officialCode.GDsettingsObjects2= [];
gdjs.title_32officialCode.GDNewTiledSpriteObjects1= [];
gdjs.title_32officialCode.GDNewTiledSpriteObjects2= [];
gdjs.title_32officialCode.GDSplashObjects1= [];
gdjs.title_32officialCode.GDSplashObjects2= [];
gdjs.title_32officialCode.GDfadeObjects1= [];
gdjs.title_32officialCode.GDfadeObjects2= [];
gdjs.title_32officialCode.GDcursortestObjects1= [];
gdjs.title_32officialCode.GDcursortestObjects2= [];
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1= [];
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects2= [];
gdjs.title_32officialCode.GDloggedInTextObjects1= [];
gdjs.title_32officialCode.GDloggedInTextObjects2= [];
gdjs.title_32officialCode.GDversionTextObjects1= [];
gdjs.title_32officialCode.GDversionTextObjects2= [];
gdjs.title_32officialCode.GDNewSpriteObjects1= [];
gdjs.title_32officialCode.GDNewSpriteObjects2= [];
gdjs.title_32officialCode.GDNewSprite2Objects1= [];
gdjs.title_32officialCode.GDNewSprite2Objects2= [];


gdjs.title_32officialCode.userFunc0x1418e80 = function GDJSInlineCode(runtimeScene) {
"use strict";
const splashes = [
    "welcome again",
    "not game of the year!",
    "Also play Berry Dash!",
    "CARLOS IS YOU",
    "tuff stuff",
    "Made in GDevelop!",
    "!!",
    "[REDACTED]",
    "#EPICSTRAIGHTMOMENTS",
    "lncvrt is the best developer",
    "should i hijack the plane or scream i have a bomb",
    "this is amazing",
    "Dont do drugs kids!",
    "the berry dash song",
    "Welcome to my VIDEOGAME",
    "hey its me its berrity",
    "did i cook?",
    "Hello World!",
    "Scientists discover the Hi",
    "1 in 20 btw",

];

const vars = runtimeScene.getVariables();
const bandera = vars.get("splashListo");

if (bandera.getAsNumber() === 0) {
  bandera.setNumber(1);

  const ultimo = vars.get("lastSplash").getAsNumber();
  let i;
  do {
    i = Math.floor(Math.random() * splashes.length);
  } while (splashes.length > 1 && i === ultimo);

  vars.get("lastSplash").setNumber(i);
  runtimeScene.getObjects("Splash").forEach(obj => obj.setString(splashes[i]));
}
};
gdjs.title_32officialCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.randomInRange(1, 100) == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.title_32officialCode.GDNewSprite2Objects1 */
gdjs.copyArray(runtimeScene.getObjects("titleText"), gdjs.title_32officialCode.GDtitleTextObjects1);
{for(var i = 0, len = gdjs.title_32officialCode.GDtitleTextObjects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDtitleTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.title_32officialCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


};gdjs.title_32officialCode.eventsList1 = function(runtimeScene) {

{


gdjs.title_32officialCode.userFunc0x1418e80(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.title_32officialCode.GDNewSprite2Objects1);
{gdjs.evtTools.sound.playMusic(runtimeScene, "Main Menu Berry Dash (FL Remake).mp3", true, 100, 1);
}
{for(var i = 0, len = gdjs.title_32officialCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDNewSprite2Objects1[i].hide();
}
}

{ //Subevents
gdjs.title_32officialCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("playButton"), gdjs.title_32officialCode.GDplayButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.title_32officialCode.GDplayButtonObjects1.length;i<l;++i) {
    if ( gdjs.title_32officialCode.GDplayButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.title_32officialCode.GDplayButtonObjects1[k] = gdjs.title_32officialCode.GDplayButtonObjects1[i];
        ++k;
    }
}
gdjs.title_32officialCode.GDplayButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "sg", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.title_32officialCode.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.title_32officialCode.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.title_32officialCode.GDNewTiledSpriteObjects1[i].getXOffset() + (2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fade"), gdjs.title_32officialCode.GDfadeObjects1);
{for(var i = 0, len = gdjs.title_32officialCode.GDfadeObjects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDfadeObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.5, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cursortest"), gdjs.title_32officialCode.GDcursortestObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.title_32officialCode.GDcursortestObjects1.length;i<l;++i) {
    if ( gdjs.title_32officialCode.GDcursortestObjects1[i].getBehavior("Opacity").getOpacity() == 58 ) {
        isConditionTrue_0 = true;
        gdjs.title_32officialCode.GDcursortestObjects1[k] = gdjs.title_32officialCode.GDcursortestObjects1[i];
        ++k;
    }
}
gdjs.title_32officialCode.GDcursortestObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.title_32officialCode.GDcursortestObjects1 */
{for(var i = 0, len = gdjs.title_32officialCode.GDcursortestObjects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDcursortestObjects1[i].setX(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) - 25);
}
}
{for(var i = 0, len = gdjs.title_32officialCode.GDcursortestObjects1.length ;i < len;++i) {
    gdjs.title_32officialCode.GDcursortestObjects1[i].setY(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0) - 25);
}
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OnScreenControlsButton"), gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1.length;i<l;++i) {
    if ( gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1[k] = gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1[i];
        ++k;
    }
}
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "login", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.title_32officialCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.title_32officialCode.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs.title_32officialCode.GDNewSpriteObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.title_32officialCode.GDNewSpriteObjects1[k] = gdjs.title_32officialCode.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs.title_32officialCode.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "skins", false);
}
}

}


};

gdjs.title_32officialCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.title_32officialCode.GDtitleTextObjects1.length = 0;
gdjs.title_32officialCode.GDtitleTextObjects2.length = 0;
gdjs.title_32officialCode.GDplayButtonObjects1.length = 0;
gdjs.title_32officialCode.GDplayButtonObjects2.length = 0;
gdjs.title_32officialCode.GDsettingsObjects1.length = 0;
gdjs.title_32officialCode.GDsettingsObjects2.length = 0;
gdjs.title_32officialCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.title_32officialCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.title_32officialCode.GDSplashObjects1.length = 0;
gdjs.title_32officialCode.GDSplashObjects2.length = 0;
gdjs.title_32officialCode.GDfadeObjects1.length = 0;
gdjs.title_32officialCode.GDfadeObjects2.length = 0;
gdjs.title_32officialCode.GDcursortestObjects1.length = 0;
gdjs.title_32officialCode.GDcursortestObjects2.length = 0;
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1.length = 0;
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects2.length = 0;
gdjs.title_32officialCode.GDloggedInTextObjects1.length = 0;
gdjs.title_32officialCode.GDloggedInTextObjects2.length = 0;
gdjs.title_32officialCode.GDversionTextObjects1.length = 0;
gdjs.title_32officialCode.GDversionTextObjects2.length = 0;
gdjs.title_32officialCode.GDNewSpriteObjects1.length = 0;
gdjs.title_32officialCode.GDNewSpriteObjects2.length = 0;
gdjs.title_32officialCode.GDNewSprite2Objects1.length = 0;
gdjs.title_32officialCode.GDNewSprite2Objects2.length = 0;

gdjs.title_32officialCode.eventsList1(runtimeScene);
gdjs.title_32officialCode.GDtitleTextObjects1.length = 0;
gdjs.title_32officialCode.GDtitleTextObjects2.length = 0;
gdjs.title_32officialCode.GDplayButtonObjects1.length = 0;
gdjs.title_32officialCode.GDplayButtonObjects2.length = 0;
gdjs.title_32officialCode.GDsettingsObjects1.length = 0;
gdjs.title_32officialCode.GDsettingsObjects2.length = 0;
gdjs.title_32officialCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.title_32officialCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.title_32officialCode.GDSplashObjects1.length = 0;
gdjs.title_32officialCode.GDSplashObjects2.length = 0;
gdjs.title_32officialCode.GDfadeObjects1.length = 0;
gdjs.title_32officialCode.GDfadeObjects2.length = 0;
gdjs.title_32officialCode.GDcursortestObjects1.length = 0;
gdjs.title_32officialCode.GDcursortestObjects2.length = 0;
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects1.length = 0;
gdjs.title_32officialCode.GDOnScreenControlsButtonObjects2.length = 0;
gdjs.title_32officialCode.GDloggedInTextObjects1.length = 0;
gdjs.title_32officialCode.GDloggedInTextObjects2.length = 0;
gdjs.title_32officialCode.GDversionTextObjects1.length = 0;
gdjs.title_32officialCode.GDversionTextObjects2.length = 0;
gdjs.title_32officialCode.GDNewSpriteObjects1.length = 0;
gdjs.title_32officialCode.GDNewSpriteObjects2.length = 0;
gdjs.title_32officialCode.GDNewSprite2Objects1.length = 0;
gdjs.title_32officialCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['title_32officialCode'] = gdjs.title_32officialCode;
