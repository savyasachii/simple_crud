const express=require("express")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(express.json())



let items=[]

app.get("/items",(req,res)=>{
    res.json(items);
})

app.post("/items",(req,res)=>{
    const nitem={id:Date.now(),name:req.body.name};
    items.push(nitem);
    res.status(201).json(nitem);
})

app.patch("/items/:id",(req,res)=>{
    const item=items.find(i=>i.id==req.params.id);
    if (item){
        item.name=req.body.name;
        res.json(item);
    }
    else{
        res.status(404).json({message:"not found"});
    }
})
app.delete("/items",(req,res)=>{
    items=items.filter(i=>i.id!=req.params.id);
    res.json({message:"item deleted"});
    
})
port=5050;
app.listen(port,() => console.log(`Server running on port ${port}`));