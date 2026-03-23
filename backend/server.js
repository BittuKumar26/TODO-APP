const app=require("./src/app")
const port=8000;
app.listen(port,()=>{
    console.log(`server os running on port :${port}`);
})