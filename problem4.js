var fileName="pdfData.jpg";
if(fileName.includes(".pdf") || fileName.includes(".docx"))
{
    console.log("Store");
}
else if(fileName[0]=='#')
{
    console.log("Store");
}
else{
    console.log("Delete");
}