const{default:mongoose}=require('mongoose');
const sellerSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    mobile:{
        type:Number,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    businessDetails:{
        businessName:{
            type:String,
        },
        businessEmail:{
            type:String,
        },
        businessMobile:{
            type:Number,
        },
        businessAddress:{
            type:String,
        },

    },
    BankDetails:{
        accountNumber:{
            type:Number,
        },
        ifscCode:{
            type:String,    

        },
        bankName:{
            type:String,
        },
        accountHolderName:{
            type:String,
        }
    },
    picupAddress:{
        type:mongoose.Schema.Types.ObjectId,
        ref :'Address'
    },
    GSTIN:{
        type:String,
        required:true,
        unique:true
    },
    role:{
        type:String,
        enum:[UserRole.SELLER],
        default:UserRole.SELLER
    },
    accountStatus:{
        type:String,
        enum:[AccountStatus.PENDING_VERIFICATION,AccountStatus.SUSPENDED,AccountStatus.ACTIVE,AccountStatus.DEACTIVATED,AccountStatus.BANNED,AccountStatus.CLOSED],
        default: AccountStatus.PENDING_VERIFICATION
    },

},{timestamps:true});
const Seller=mongoose.model('Seller',sellerSchema);
module.exports=Seller;