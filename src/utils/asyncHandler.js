const asyncHandler=(fn)=>async (req,res,next)=>{
    Promise.resolve(fn(req,res,next)).catch((err)=>{
        res.status(err.code||500).json({
            success:false,
            message:err.message
        })
    })


}

export default asyncHandler;