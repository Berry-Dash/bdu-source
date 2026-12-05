gdjs.skinsCode = {};
gdjs.skinsCode.localVariables = [];
gdjs.skinsCode.idToCallbackMap = new Map();
gdjs.skinsCode.GDCarlosObjects1= [];
gdjs.skinsCode.GDCarlosObjects2= [];
gdjs.skinsCode.GDNewTextObjects1= [];
gdjs.skinsCode.GDNewTextObjects2= [];
gdjs.skinsCode.GDNewTiledSpriteObjects1= [];
gdjs.skinsCode.GDNewTiledSpriteObjects2= [];
gdjs.skinsCode.GDNewTiledSprite2Objects1= [];
gdjs.skinsCode.GDNewTiledSprite2Objects2= [];
gdjs.skinsCode.GDNewSpriteObjects1= [];
gdjs.skinsCode.GDNewSpriteObjects2= [];
gdjs.skinsCode.GDOnScreenControlsButtonObjects1= [];
gdjs.skinsCode.GDOnScreenControlsButtonObjects2= [];
gdjs.skinsCode.GDKing_9595CarlosObjects1= [];
gdjs.skinsCode.GDKing_9595CarlosObjects2= [];
gdjs.skinsCode.GDLunchvrtObjects1= [];
gdjs.skinsCode.GDLunchvrtObjects2= [];


gdjs.skinsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Carlos"), gdjs.skinsCode.GDCarlosObjects1);
{gdjs.evtTools.sound.playMusic(runtimeScene, "BandCampDownloader.app - 034 - My Luxurious Summer Villa - SH2K.mp3", true, 100, 1);
}
{for(var i = 0, len = gdjs.skinsCode.GDCarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("PlatformerObject").ignoreDefaultControls(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OnScreenControlsButton"), gdjs.skinsCode.GDOnScreenControlsButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.skinsCode.GDOnScreenControlsButtonObjects1.length;i<l;++i) {
    if ( gdjs.skinsCode.GDOnScreenControlsButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.skinsCode.GDOnScreenControlsButtonObjects1[k] = gdjs.skinsCode.GDOnScreenControlsButtonObjects1[i];
        ++k;
    }
}
gdjs.skinsCode.GDOnScreenControlsButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "title official", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Carlos"), gdjs.skinsCode.GDCarlosObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.skinsCode.GDCarlosObjects1.length;i<l;++i) {
    if ( gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.skinsCode.GDCarlosObjects1[k] = gdjs.skinsCode.GDCarlosObjects1[i];
        ++k;
    }
}
gdjs.skinsCode.GDCarlosObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.skinsCode.GDCarlosObjects1 */
{for(var i = 0, len = gdjs.skinsCode.GDCarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{runtimeScene.getGame().getVariables().getFromIndex(11).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("King_Carlos"), gdjs.skinsCode.GDKing_9595CarlosObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.skinsCode.GDKing_9595CarlosObjects1.length;i<l;++i) {
    if ( gdjs.skinsCode.GDKing_9595CarlosObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.skinsCode.GDKing_9595CarlosObjects1[k] = gdjs.skinsCode.GDKing_9595CarlosObjects1[i];
        ++k;
    }
}
gdjs.skinsCode.GDKing_9595CarlosObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.skinsCode.GDKing_9595CarlosObjects1 */
{for(var i = 0, len = gdjs.skinsCode.GDKing_9595CarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDKing_9595CarlosObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{runtimeScene.getGame().getVariables().getFromIndex(11).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Lunchvrt"), gdjs.skinsCode.GDLunchvrtObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.skinsCode.GDLunchvrtObjects1.length;i<l;++i) {
    if ( gdjs.skinsCode.GDLunchvrtObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.skinsCode.GDLunchvrtObjects1[k] = gdjs.skinsCode.GDLunchvrtObjects1[i];
        ++k;
    }
}
gdjs.skinsCode.GDLunchvrtObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.skinsCode.GDLunchvrtObjects1 */
{for(var i = 0, len = gdjs.skinsCode.GDLunchvrtObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDLunchvrtObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{runtimeScene.getGame().getVariables().getFromIndex(11).setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Carlos"), gdjs.skinsCode.GDCarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("King_Carlos"), gdjs.skinsCode.GDKing_9595CarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("Lunchvrt"), gdjs.skinsCode.GDLunchvrtObjects1);
{for(var i = 0, len = gdjs.skinsCode.GDCarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", true);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDKing_9595CarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDKing_9595CarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDLunchvrtObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDLunchvrtObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Carlos"), gdjs.skinsCode.GDCarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("King_Carlos"), gdjs.skinsCode.GDKing_9595CarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("Lunchvrt"), gdjs.skinsCode.GDLunchvrtObjects1);
{for(var i = 0, len = gdjs.skinsCode.GDCarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDLunchvrtObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDLunchvrtObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDKing_9595CarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDKing_9595CarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Carlos"), gdjs.skinsCode.GDCarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("King_Carlos"), gdjs.skinsCode.GDKing_9595CarlosObjects1);
gdjs.copyArray(runtimeScene.getObjects("Lunchvrt"), gdjs.skinsCode.GDLunchvrtObjects1);
{for(var i = 0, len = gdjs.skinsCode.GDLunchvrtObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDLunchvrtObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", true);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDCarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDCarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
{for(var i = 0, len = gdjs.skinsCode.GDKing_9595CarlosObjects1.length ;i < len;++i) {
    gdjs.skinsCode.GDKing_9595CarlosObjects1[i].getBehavior("Effect").enableEffect("Power-up Glow", false);
}
}
}

}


};

gdjs.skinsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.skinsCode.GDCarlosObjects1.length = 0;
gdjs.skinsCode.GDCarlosObjects2.length = 0;
gdjs.skinsCode.GDNewTextObjects1.length = 0;
gdjs.skinsCode.GDNewTextObjects2.length = 0;
gdjs.skinsCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.skinsCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.skinsCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.skinsCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.skinsCode.GDNewSpriteObjects1.length = 0;
gdjs.skinsCode.GDNewSpriteObjects2.length = 0;
gdjs.skinsCode.GDOnScreenControlsButtonObjects1.length = 0;
gdjs.skinsCode.GDOnScreenControlsButtonObjects2.length = 0;
gdjs.skinsCode.GDKing_9595CarlosObjects1.length = 0;
gdjs.skinsCode.GDKing_9595CarlosObjects2.length = 0;
gdjs.skinsCode.GDLunchvrtObjects1.length = 0;
gdjs.skinsCode.GDLunchvrtObjects2.length = 0;

gdjs.skinsCode.eventsList0(runtimeScene);
gdjs.skinsCode.GDCarlosObjects1.length = 0;
gdjs.skinsCode.GDCarlosObjects2.length = 0;
gdjs.skinsCode.GDNewTextObjects1.length = 0;
gdjs.skinsCode.GDNewTextObjects2.length = 0;
gdjs.skinsCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.skinsCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.skinsCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.skinsCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.skinsCode.GDNewSpriteObjects1.length = 0;
gdjs.skinsCode.GDNewSpriteObjects2.length = 0;
gdjs.skinsCode.GDOnScreenControlsButtonObjects1.length = 0;
gdjs.skinsCode.GDOnScreenControlsButtonObjects2.length = 0;
gdjs.skinsCode.GDKing_9595CarlosObjects1.length = 0;
gdjs.skinsCode.GDKing_9595CarlosObjects2.length = 0;
gdjs.skinsCode.GDLunchvrtObjects1.length = 0;
gdjs.skinsCode.GDLunchvrtObjects2.length = 0;


return;

}

gdjs['skinsCode'] = gdjs.skinsCode;
