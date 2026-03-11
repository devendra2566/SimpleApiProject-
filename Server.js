let http=require('http');
const server=http.createServer((req,res)=>{
    if(req.url=='/'){
    res.write("this is home route")
    res.end()
}
    else if(req.url=='/about'){
        res.write('this is about page.......')
        console.log("this is url",req)
        res.end()
    }else if(req.url=="/contact"){
        res.write("this is contact page ")
        res.end()
    }else if(req.url=="/inf0"){
        res.write('this is info page')
        res.end()
    }
    else{
        res.write("page is not founnd")
        res.end()
    }
})
server.listen(3000,()=>{
    console.log("server is running on port 3000")
})