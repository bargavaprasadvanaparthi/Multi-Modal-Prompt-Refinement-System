const express=require("express")
const cors=require("cors");
const multer = require("multer");

const {createPromptBlueprint,product_intent,functional_requirements,technical_requirements, assumptions,missing_information,extractTextFromPDF}=require("./PromptRefiner");
const e = require("express");
const PORT = 5000;

const app=express()
app.use(cors());
const upload=multer();

app.post("/api/refine",upload.single("promptFile"), async (req,res)=>{

     let response=createPromptBlueprint();
   
     let file=req.file;
     let filetext="";
     if(file){
      if(file.mimetype==="text/plain"){
         filetext=file.buffer.toString("utf-8");
         console.log(filetext);
      }
      if(file.mimetype=="application/pdf"){
        response.alert=true;
      }
       
     }
    

    console.log(req.body.prompt);
    let combinedPrompt = req.body.prompt.toLowerCase()+" "+filetext.toLowerCase();
    
    product_intent(combinedPrompt,response);

    if (response.product_intent=="Undefined product intent"){
        
        response.product_intent="Could not determine product intent. Please provide more specific details."
    
        return res.status(400).json(response);
       
    }

    functional_requirements(combinedPrompt,response );
    technical_requirements(combinedPrompt,response);
    assumptions(combinedPrompt,response);
    missing_information(combinedPrompt,response);
    res.json(response);
})


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


