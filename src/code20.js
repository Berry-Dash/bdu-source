gdjs.deletedataCode = {};
gdjs.deletedataCode.localVariables = [];
gdjs.deletedataCode.idToCallbackMap = new Map();
gdjs.deletedataCode.GDtextObjects1= [];
gdjs.deletedataCode.GDtextObjects2= [];
gdjs.deletedataCode.GDyeObjects1= [];
gdjs.deletedataCode.GDyeObjects2= [];
gdjs.deletedataCode.GDnoObjects1= [];
gdjs.deletedataCode.GDnoObjects2= [];
gdjs.deletedataCode.GDNewTiledSpriteObjects1= [];
gdjs.deletedataCode.GDNewTiledSpriteObjects2= [];


gdjs.deletedataCode.asyncCallback27876420 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.deletedataCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "title official", false);
}
gdjs.deletedataCode.localVariables.length = 0;
}
gdjs.deletedataCode.idToCallbackMap.set(27876420, gdjs.deletedataCode.asyncCallback27876420);
gdjs.deletedataCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.deletedataCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.deletedataCode.asyncCallback27876420(runtimeScene, asyncObjectsList)), 27876420, asyncObjectsList);
}
}

}


};gdjs.deletedataCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "void.mp3", true, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ye"), gdjs.deletedataCode.GDyeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.deletedataCode.GDyeObjects1.length;i<l;++i) {
    if ( gdjs.deletedataCode.GDyeObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.deletedataCode.GDyeObjects1[k] = gdjs.deletedataCode.GDyeObjects1[i];
        ++k;
    }
}
gdjs.deletedataCode.GDyeObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("text"), gdjs.deletedataCode.GDtextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(4).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(8).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(10).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "ach1", runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "ach2", runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "ach3", runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "ach4", runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "boss2", runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "boss3", runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "boss4", runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "boss5", runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("bdu", "score", runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber());
}
{for(var i = 0, len = gdjs.deletedataCode.GDtextObjects1.length ;i < len;++i) {
    gdjs.deletedataCode.GDtextObjects1[i].getBehavior("Text").setText("All data has been successfully deleted");
}
}

{ //Subevents
gdjs.deletedataCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("no"), gdjs.deletedataCode.GDnoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.deletedataCode.GDnoObjects1.length;i<l;++i) {
    if ( gdjs.deletedataCode.GDnoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.deletedataCode.GDnoObjects1[k] = gdjs.deletedataCode.GDnoObjects1[i];
        ++k;
    }
}
gdjs.deletedataCode.GDnoObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "title official", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.deletedataCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.deletedataCode.GDtextObjects1.length = 0;
gdjs.deletedataCode.GDtextObjects2.length = 0;
gdjs.deletedataCode.GDyeObjects1.length = 0;
gdjs.deletedataCode.GDyeObjects2.length = 0;
gdjs.deletedataCode.GDnoObjects1.length = 0;
gdjs.deletedataCode.GDnoObjects2.length = 0;
gdjs.deletedataCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.deletedataCode.GDNewTiledSpriteObjects2.length = 0;

gdjs.deletedataCode.eventsList1(runtimeScene);
gdjs.deletedataCode.GDtextObjects1.length = 0;
gdjs.deletedataCode.GDtextObjects2.length = 0;
gdjs.deletedataCode.GDyeObjects1.length = 0;
gdjs.deletedataCode.GDyeObjects2.length = 0;
gdjs.deletedataCode.GDnoObjects1.length = 0;
gdjs.deletedataCode.GDnoObjects2.length = 0;
gdjs.deletedataCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.deletedataCode.GDNewTiledSpriteObjects2.length = 0;


return;

}

gdjs['deletedataCode'] = gdjs.deletedataCode;
