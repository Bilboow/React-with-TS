type Info ={
    id:Number,
    name:String,
    email:String,
};

type AdminListInfo = Info & {
    role:String,
    lastlogin:Date,
}; 

export{type Info, type AdminListInfo};