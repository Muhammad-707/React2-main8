import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { putUser, setOpenEdit } from '../reducer/UserSlice';

export default function EditPage() {
  const dispatch = useDispatch();
  const editUser = useSelector((state: any) => state.users.editUser);

  const formik = useFormik({
    initialValues: {
      title: editUser?.name2 || '',
      closingDate: editUser?.date || '',
      level: editUser?.level || '',
      phone: editUser?.phone || '',
      location: editUser?.city2 || '',
      description: editUser?.description || '',
    },
    validationSchema: Yup.object({
      title: Yup.string().required('Required'),
      level: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      dispatch(putUser({
        id: editUser.id,
        name2: values.title,
        date: values.closingDate,
        level: values.level,
        phone: values.phone,
        city2: values.location,
        description: values.description
      }));
      dispatch(setOpenEdit(false));
    },
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <nav className="flex items-center gap-2 text-gray-400 text-sm mb-8">
        <span>Admin</span> <ChevronRight size={14} />
        <span>Job Ads</span> <ChevronRight size={14} />
        <span className="text-slate-900 font-semibold">Edit job</span>
      </nav>

      <form onSubmit={formik.handleSubmit}>
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-[42px] font-bold text-slate-800">Edit Details</h1>
          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => dispatch(setOpenEdit(false))} className="border-[#2196F3] text-[#2196F3] h-12 px-10 rounded-md font-bold uppercase">Cancel</Button>
            <Button type="submit" className="bg-[#2196F3] hover:bg-[#1976D2] text-white h-12 px-12 rounded-md font-bold uppercase shadow-md">Save Changes</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <Input name="title" placeholder="Title" onChange={formik.handleChange} value={formik.values.title} className="h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6" />
          <Input name="closingDate" type="date" onChange={formik.handleChange} value={formik.values.closingDate} className="h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6 text-gray-500" />
          
          <Select onValueChange={(value) => formik.setFieldValue('level', value)} defaultValue={formik.values.level}>
            <SelectTrigger style={{ height: '64px' }} className="w-full bg-white border-gray-300 rounded-lg text-lg px-6"><SelectValue placeholder="Level" /></SelectTrigger>
            <SelectContent><SelectItem value="Junior">Junior</SelectItem><SelectItem value="Middle">Middle</SelectItem><SelectItem value="Senior">Senior</SelectItem></SelectContent>
          </Select>

          <Input name="phone" placeholder="Phone number" onChange={formik.handleChange} value={formik.values.phone} className="h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6" />
          <Input name="location" placeholder="Location" className="md:col-span-2 h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6" onChange={formik.handleChange} value={formik.values.location} />
          <Textarea name="description" placeholder="Description" className="md:col-span-2 min-h-[200px] bg-white border-gray-300 rounded-lg text-lg p-6 resize-none" onChange={formik.handleChange} value={formik.values.description} />
        </div>
      </form>
    </div>
  );
}