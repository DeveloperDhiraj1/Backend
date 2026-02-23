class SellerService{
    async createSeller(sellerData){
        const existingSeller=await Seller.findOne({email:sellerData.email});
        if(existingSeller){
            throw new Error('Seller with this email already exists');
        }
        let savedAddress=sellerData.picupAddress;
        savedAddress=await Address.create(sellerData.picupAddress);
        const newSeller=new Seller({
            sellerName:sellerData.sellerName,
            email:sellerData.email,
            pickupAddress:savedAddress._id,
            mobile:sellerData.mobile,
            password:sellerData.password,
            businessDetails:sellerData.businessDetails,
            BankDetails:sellerData.BankDetails,
            GSTIN:sellerData.GSTIN,

        })
        return await newSeller.save();
          
    }

    async getSellerProfile(jwt){
        const email=jwtProvider.getEmailFromJwt(jwt);
        return this.getSellerByEmail(email);

    }
    async getSellerByEmail(email){
        const seller= await Seller.findOne({email:email});
        if(!seller){
            throw new Error('Seller not found');
        }
        return seller;

    }
    async getSellerById(id){
        const seller= await Seller.findById(id);
        if(!seller){
            throw new Error('Seller not found');
        }   
        return seller;
    }
    async getAllSellers(){
        return await Seller.find({accountStatus:AccountStatus});
    }
    async updateSellerProfile(existingSeller,sellerData){
        return await Seller.findByIdAndUpdate(existingSeller._id,sellerData,{new:true});
    }
    async updateSellerStatus(sellerId,status){
        return await Seller.findByIdAndUpdate(sellerId,{$set:{accountStatus:status}},{new:true});
    }


    async deleteSeller(id){
        const deletedSeller=await Seller.findByIdAndDelete(id);     
        return deletedSeller;
    }
        

}
module.exports=new SellerService();
