
import type { Response, Request } from "express";
import { addCategoryService, getCategoryService, createMakeService, getCarMakeService, CreateCarModelService, getCarModelService, createCarService, getCarsService } from "./cars.service";


export const CreateCarCategory = async(req:Request, res:Response)=>{
   try {
      const { name, slug, description } = req.body
      const data = await addCategoryService(name,slug,description)
      return res.status(200).json({message:"Category added successfully", data:data, status:true})
   } catch (error:any) {
      return res.status(200).json({status:false, messaga:error.message})
   }


}

export const getAllCategory = async (req:Request, res:Response)=>{
   try {
      const data =  await getCategoryService()
      return res.status(200).json({data:data, status:true})

   } catch (error:any) {
      return res.status(200).json({status:false, message:error.message})
   }
}

export const CreateCarMakes = async (req:Request, res:Response)=>{
   try {
      const {name, slug} = req.body
      const data = await createMakeService(name, slug)
      return res.status(200).json({status:true, message:"Car Makes created successfully!"})
   } catch (error:any) {
      return res.status(200).json({status:false, message:error.message})
   }
}

export const getAllCarMake = async (req: Request, res: Response) => {
   try {
      const data = await getCarMakeService()
      return res.status(200).json({ data: data, status: true })

   } catch (error: any) {
      return res.status(200).json({ status: false, message: error.message })
   }
}

export const getAllCarModel = async (req: Request, res: Response) => {
   try {
      const data = await getCarModelService()
      return res.status(200).json({ data: data, status: true })

   } catch (error: any) {
      return res.status(200).json({ status: false, message: error.message })
   }
}


export const CreateCarModel = async(req:Request, res:Response)=>{
   try {
      const {name, slug, makeId} = req.body
      const data = await CreateCarModelService(name, slug, makeId)
      return res.status(200).json({status:true, message:"Car Model created successfully!", data:data})
   } catch (error:any) {
      return res.status(200).json({status:false, message:error.message})
   }
}


export const createCar = async(req:Request, res:Response)=>{
   const {make_id,
      model_id,
      category_id,
      stock_number,
      ownership_type,
      condition,
      operational_status,
      year,
      vin,
      registration_number,
      transmission,
      fuel_type,
      milage_km,
      color,
      seats,
      description,
      is_active,
} = req.body
   try {
      const data = await createCarService(
         make_id,
         model_id,
         category_id,
         stock_number,
         ownership_type,
         condition,
         operational_status,
         year,
         vin,
         registration_number,
         transmission,
         fuel_type,
         milage_km,
         color,
         seats,
         description,
         is_active
      )
      return res.status(200).json({ status: true, message: "Car created successfully!", data: data })
   } catch (error: any) {
      return res.status(200).json({ status: false, message: error.message })
   }
}


export const getAllCars = async(req:Request, res:Response)=>{
   try {
      const data = await getCarsService()
      return res.status(200).json({ data: data, status: true })
   } catch (error: any) {
      return res.status(200).json({ status: false, message: error.message })
   }
}