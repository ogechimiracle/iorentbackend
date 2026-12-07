import { db } from "../../db"
import { vehicleCategories, vehicleMakes, vehicleModels, vehicleOperationalStatusEnum, vehicleOwnershipTypeEnum, vehicles } from "../../db/schema"
import { randomUUID } from "node:crypto";
import { vehicleConditionEnum } from "../../db/schema";
import { eq } from "drizzle-orm";



type VehicleCondition = (typeof vehicleConditionEnum.enumValues)[number];
type VehicleOwnership = (typeof vehicleOwnershipTypeEnum.enumValues)[number];
type VehicleOperationalStatus =
   (typeof vehicleOperationalStatusEnum.enumValues)[number];

export const addCategoryService = async(name:string, slug:string, description:string)=>{
   try {
      const data = await db.insert(vehicleCategories).values({
         id: randomUUID(),
         name: name,
         slug:slug,
         description:description
      }).returning()
      return data
   } catch (error:any) {
      console.log(error.message)
   }
}


export const getCategoryService = async ()=>{
   try {
      const data = await db.select().from(vehicleCategories)
      return data
   } catch (error:any) {
      console.log(error.message)
   }
}

export const createMakeService = async (name:string, slug:string)=>{
   try {
      const data = await db.insert(vehicleMakes).values({
         id:randomUUID(),
         name:name,
         slug:slug
      }).returning()
      return data
   } catch (error:any) {
      console.log(error.message)
   }
}

export const getCarMakeService = async () => {
   try {
      const data = await db.select().from(vehicleMakes)
      return data
   } catch (error: any) {
      console.log(error.message)
   }
}


export const getCarModelService = async () => {
   try {
      const data = await db.select().from(vehicleModels)
      return data
   } catch (error: any) {
      console.log(error.message)
   }
}


export const CreateCarModelService = async (name: string, slug:string, makeId:string)=>{

   try{
      const data = await db.insert(vehicleModels).values({
         id:randomUUID(),
         name:name,
         slug:slug,
         makeId:makeId
      }).returning()
      return data
   }catch(error:any){
      console.log(error.message)
   }

}


export const createCarService = async (
   make_id: string,model_id: string,category_id: string,
   stock_number: string,ownership_type: VehicleOwnership,condition: VehicleCondition,operational_status: VehicleOperationalStatus,
   year: string,vin: string,registration_number: string,transmission: string,fuel_type: string,milage_km: number,color: string,seats: number,description: string,
   is_active: boolean,
)=>{
  
   try {
     const data = await db.insert(vehicles).values({
      id: randomUUID(),
      makeId: make_id,
      categoryId: category_id,
      modelId: model_id,
      year: Number(year),
      stockNumber: stock_number,
      ownershipType: ownership_type,
      condition,
      operationalStatus: operational_status,
      vin,
      registrationNumber: registration_number,
      transmission,
      fuelType: fuel_type,
      mileageKm: milage_km,
      color,
      seats,
      description,
      isActive: is_active
     }).returning()
     return data
   } catch (error) {
      console.log(error)
   }

}


export const getCarsService = async () => {
   try {
      const data = await db.query.vehicles.findMany({
         with: {
            model: true,
            make: true,
            category: true,
         },
      });

      return data;
   } catch (error) {
      console.error(error);
      throw error;
   }
};

