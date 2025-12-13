import multer from "multer"

// multer middlleware to accest files and save as a ref in public/temp folder
const storage=multer.diskStorage({
    destination:function (req,file,cb){
        cb(null,"./public/temp")
    },
    filename:function (req,file,cb){
        cb(null,file.originalname)
    }
})

export const upload=multer({
    storage,
})