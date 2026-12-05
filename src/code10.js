gdjs.sbCode = {};
gdjs.sbCode.localVariables = [];
gdjs.sbCode.idToCallbackMap = new Map();
gdjs.sbCode.GDNewTextObjects1= [];
gdjs.sbCode.GDNewTextObjects2= [];
gdjs.sbCode.GDNewTextObjects3= [];
gdjs.sbCode.GDSmallGreyButtonObjects1= [];
gdjs.sbCode.GDSmallGreyButtonObjects2= [];
gdjs.sbCode.GDSmallGreyButtonObjects3= [];
gdjs.sbCode.GDsettingsObjects1= [];
gdjs.sbCode.GDsettingsObjects2= [];
gdjs.sbCode.GDsettingsObjects3= [];
gdjs.sbCode.GDNewTiledSpriteObjects1= [];
gdjs.sbCode.GDNewTiledSpriteObjects2= [];
gdjs.sbCode.GDNewTiledSpriteObjects3= [];
gdjs.sbCode.GDNewText2Objects1= [];
gdjs.sbCode.GDNewText2Objects2= [];
gdjs.sbCode.GDNewText2Objects3= [];
gdjs.sbCode.GDpainterObjects1= [];
gdjs.sbCode.GDpainterObjects2= [];
gdjs.sbCode.GDpainterObjects3= [];
gdjs.sbCode.GDbackObjects1= [];
gdjs.sbCode.GDbackObjects2= [];
gdjs.sbCode.GDbackObjects3= [];
gdjs.sbCode.GDNewSpriteObjects1= [];
gdjs.sbCode.GDNewSpriteObjects2= [];
gdjs.sbCode.GDNewSpriteObjects3= [];
gdjs.sbCode.GDNewSprite2Objects1= [];
gdjs.sbCode.GDNewSprite2Objects2= [];
gdjs.sbCode.GDNewSprite2Objects3= [];
gdjs.sbCode.GDSmallGreyButton3Objects1= [];
gdjs.sbCode.GDSmallGreyButton3Objects2= [];
gdjs.sbCode.GDSmallGreyButton3Objects3= [];
gdjs.sbCode.GDlunchObjects1= [];
gdjs.sbCode.GDlunchObjects2= [];
gdjs.sbCode.GDlunchObjects3= [];
gdjs.sbCode.GDbensonObjects1= [];
gdjs.sbCode.GDbensonObjects2= [];
gdjs.sbCode.GDbensonObjects3= [];
gdjs.sbCode.GDNewText3Objects1= [];
gdjs.sbCode.GDNewText3Objects2= [];
gdjs.sbCode.GDNewText3Objects3= [];
gdjs.sbCode.GDRedButtonObjects1= [];
gdjs.sbCode.GDRedButtonObjects2= [];
gdjs.sbCode.GDRedButtonObjects3= [];
gdjs.sbCode.GDlncvrtObjects1= [];
gdjs.sbCode.GDlncvrtObjects2= [];
gdjs.sbCode.GDlncvrtObjects3= [];


gdjs.sbCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects2);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects2.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects2[i].getBehavior("Text").setText("Coming Soon...");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects2);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects2.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects2[i].getBehavior("Text").setText("Not Implemented Yet");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects2);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects2.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects2[i].getBehavior("Text").setText("You can only play these");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects2);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects2.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects2[i].getBehavior("Text").setText("i am a carrot");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects2);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects2.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects2[i].getBehavior("Text").setText("More Bosses in Newer Updates!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.sbCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.sbCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.sbCode.GDNewText2Objects1[i].getBehavior("Text").setText("Coming VERY Soon (1.6 showers)");
}
}
}

}


};gdjs.sbCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Main Menu Berry Dash (FL Remake).mp3", true, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SmallGreyButton"), gdjs.sbCode.GDSmallGreyButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDSmallGreyButtonObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDSmallGreyButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDSmallGreyButtonObjects1[k] = gdjs.sbCode.GDSmallGreyButtonObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDSmallGreyButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bossfight", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("painter"), gdjs.sbCode.GDpainterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDpainterObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDpainterObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDpainterObjects1[k] = gdjs.sbCode.GDpainterObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDpainterObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bossfight2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("lunch"), gdjs.sbCode.GDlunchObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDlunchObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDlunchObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDlunchObjects1[k] = gdjs.sbCode.GDlunchObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDlunchObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bossfight3", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.sbCode.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.sbCode.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.sbCode.GDNewTiledSpriteObjects1[i].getXOffset() + (2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomInRange(1, 6));
}

{ //Subevents
gdjs.sbCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.sbCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDbackObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDbackObjects1[k] = gdjs.sbCode.GDbackObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDbackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "sg", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SmallGreyButton3"), gdjs.sbCode.GDSmallGreyButton3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDSmallGreyButton3Objects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDSmallGreyButton3Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDSmallGreyButton3Objects1[k] = gdjs.sbCode.GDSmallGreyButton3Objects1[i];
        ++k;
    }
}
gdjs.sbCode.GDSmallGreyButton3Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Confirm_06.aac", false, 100, 1);
}
{gdjs.evtTools.storage.deleteElementFromJSONFile("bdu", "boss2");
}
{gdjs.evtTools.storage.deleteElementFromJSONFile("bdu", "boss3");
}
{gdjs.evtTools.storage.deleteElementFromJSONFile("bdu", "boss4");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("benson"), gdjs.sbCode.GDbensonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDbensonObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDbensonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDbensonObjects1[k] = gdjs.sbCode.GDbensonObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDbensonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bossfight4", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("benson"), gdjs.sbCode.GDbensonObjects1);
gdjs.copyArray(runtimeScene.getObjects("lncvrt"), gdjs.sbCode.GDlncvrtObjects1);
gdjs.copyArray(runtimeScene.getObjects("lunch"), gdjs.sbCode.GDlunchObjects1);
gdjs.copyArray(runtimeScene.getObjects("painter"), gdjs.sbCode.GDpainterObjects1);
{for(var i = 0, len = gdjs.sbCode.GDpainterObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDpainterObjects1[i].SetLabelTextOp("???", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDbensonObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDbensonObjects1[i].SetLabelTextOp("???", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDlunchObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlunchObjects1[i].SetLabelTextOp("???", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDpainterObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDpainterObjects1[i].Activate(false, null);
}
}
{gdjs.evtTools.storage.readNumberFromJSONFile("bdu", "boss2", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(7));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("bdu", "boss3", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(8));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("bdu", "boss4", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(9));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("bdu", "boss5", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(10));
}
{for(var i = 0, len = gdjs.sbCode.GDlunchObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlunchObjects1[i].Activate(false, null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDbensonObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDbensonObjects1[i].Activate(false, null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDlncvrtObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlncvrtObjects1[i].SetLabelTextOp("???", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDlncvrtObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlncvrtObjects1[i].Activate(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("painter"), gdjs.sbCode.GDpainterObjects1);
{for(var i = 0, len = gdjs.sbCode.GDpainterObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDpainterObjects1[i].SetLabelTextOp("The Painter", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDpainterObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDpainterObjects1[i].Activate(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(8).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("lunch"), gdjs.sbCode.GDlunchObjects1);
{for(var i = 0, len = gdjs.sbCode.GDlunchObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlunchObjects1[i].SetLabelTextOp("Lunchvrt", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDlunchObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlunchObjects1[i].Activate(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(9).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("benson"), gdjs.sbCode.GDbensonObjects1);
{for(var i = 0, len = gdjs.sbCode.GDbensonObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDbensonObjects1[i].SetLabelTextOp("Benson", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDbensonObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDbensonObjects1[i].Activate(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("lncvrt"), gdjs.sbCode.GDlncvrtObjects1);
{for(var i = 0, len = gdjs.sbCode.GDlncvrtObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlncvrtObjects1[i].SetLabelTextOp("Lncvrt", null);
}
}
{for(var i = 0, len = gdjs.sbCode.GDlncvrtObjects1.length ;i < len;++i) {
    gdjs.sbCode.GDlncvrtObjects1[i].Activate(true, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("lncvrt"), gdjs.sbCode.GDlncvrtObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sbCode.GDlncvrtObjects1.length;i<l;++i) {
    if ( gdjs.sbCode.GDlncvrtObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sbCode.GDlncvrtObjects1[k] = gdjs.sbCode.GDlncvrtObjects1[i];
        ++k;
    }
}
gdjs.sbCode.GDlncvrtObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bossfight5", false);
}
}

}


};

gdjs.sbCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.sbCode.GDNewTextObjects1.length = 0;
gdjs.sbCode.GDNewTextObjects2.length = 0;
gdjs.sbCode.GDNewTextObjects3.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects1.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects2.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects3.length = 0;
gdjs.sbCode.GDsettingsObjects1.length = 0;
gdjs.sbCode.GDsettingsObjects2.length = 0;
gdjs.sbCode.GDsettingsObjects3.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.sbCode.GDNewText2Objects1.length = 0;
gdjs.sbCode.GDNewText2Objects2.length = 0;
gdjs.sbCode.GDNewText2Objects3.length = 0;
gdjs.sbCode.GDpainterObjects1.length = 0;
gdjs.sbCode.GDpainterObjects2.length = 0;
gdjs.sbCode.GDpainterObjects3.length = 0;
gdjs.sbCode.GDbackObjects1.length = 0;
gdjs.sbCode.GDbackObjects2.length = 0;
gdjs.sbCode.GDbackObjects3.length = 0;
gdjs.sbCode.GDNewSpriteObjects1.length = 0;
gdjs.sbCode.GDNewSpriteObjects2.length = 0;
gdjs.sbCode.GDNewSpriteObjects3.length = 0;
gdjs.sbCode.GDNewSprite2Objects1.length = 0;
gdjs.sbCode.GDNewSprite2Objects2.length = 0;
gdjs.sbCode.GDNewSprite2Objects3.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects1.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects2.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects3.length = 0;
gdjs.sbCode.GDlunchObjects1.length = 0;
gdjs.sbCode.GDlunchObjects2.length = 0;
gdjs.sbCode.GDlunchObjects3.length = 0;
gdjs.sbCode.GDbensonObjects1.length = 0;
gdjs.sbCode.GDbensonObjects2.length = 0;
gdjs.sbCode.GDbensonObjects3.length = 0;
gdjs.sbCode.GDNewText3Objects1.length = 0;
gdjs.sbCode.GDNewText3Objects2.length = 0;
gdjs.sbCode.GDNewText3Objects3.length = 0;
gdjs.sbCode.GDRedButtonObjects1.length = 0;
gdjs.sbCode.GDRedButtonObjects2.length = 0;
gdjs.sbCode.GDRedButtonObjects3.length = 0;
gdjs.sbCode.GDlncvrtObjects1.length = 0;
gdjs.sbCode.GDlncvrtObjects2.length = 0;
gdjs.sbCode.GDlncvrtObjects3.length = 0;

gdjs.sbCode.eventsList1(runtimeScene);
gdjs.sbCode.GDNewTextObjects1.length = 0;
gdjs.sbCode.GDNewTextObjects2.length = 0;
gdjs.sbCode.GDNewTextObjects3.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects1.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects2.length = 0;
gdjs.sbCode.GDSmallGreyButtonObjects3.length = 0;
gdjs.sbCode.GDsettingsObjects1.length = 0;
gdjs.sbCode.GDsettingsObjects2.length = 0;
gdjs.sbCode.GDsettingsObjects3.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.sbCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.sbCode.GDNewText2Objects1.length = 0;
gdjs.sbCode.GDNewText2Objects2.length = 0;
gdjs.sbCode.GDNewText2Objects3.length = 0;
gdjs.sbCode.GDpainterObjects1.length = 0;
gdjs.sbCode.GDpainterObjects2.length = 0;
gdjs.sbCode.GDpainterObjects3.length = 0;
gdjs.sbCode.GDbackObjects1.length = 0;
gdjs.sbCode.GDbackObjects2.length = 0;
gdjs.sbCode.GDbackObjects3.length = 0;
gdjs.sbCode.GDNewSpriteObjects1.length = 0;
gdjs.sbCode.GDNewSpriteObjects2.length = 0;
gdjs.sbCode.GDNewSpriteObjects3.length = 0;
gdjs.sbCode.GDNewSprite2Objects1.length = 0;
gdjs.sbCode.GDNewSprite2Objects2.length = 0;
gdjs.sbCode.GDNewSprite2Objects3.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects1.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects2.length = 0;
gdjs.sbCode.GDSmallGreyButton3Objects3.length = 0;
gdjs.sbCode.GDlunchObjects1.length = 0;
gdjs.sbCode.GDlunchObjects2.length = 0;
gdjs.sbCode.GDlunchObjects3.length = 0;
gdjs.sbCode.GDbensonObjects1.length = 0;
gdjs.sbCode.GDbensonObjects2.length = 0;
gdjs.sbCode.GDbensonObjects3.length = 0;
gdjs.sbCode.GDNewText3Objects1.length = 0;
gdjs.sbCode.GDNewText3Objects2.length = 0;
gdjs.sbCode.GDNewText3Objects3.length = 0;
gdjs.sbCode.GDRedButtonObjects1.length = 0;
gdjs.sbCode.GDRedButtonObjects2.length = 0;
gdjs.sbCode.GDRedButtonObjects3.length = 0;
gdjs.sbCode.GDlncvrtObjects1.length = 0;
gdjs.sbCode.GDlncvrtObjects2.length = 0;
gdjs.sbCode.GDlncvrtObjects3.length = 0;


return;

}

gdjs['sbCode'] = gdjs.sbCode;
