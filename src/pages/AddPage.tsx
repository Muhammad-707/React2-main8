import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronRight } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addUser } from '../reducer/UserSlice'; 

interface AddPageProps {
  onCancel: () => void;
}

export default function AddPage({ onCancel }: AddPageProps) {
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    closingDate: Yup.string().required('Select a closing date'),
    level: Yup.string().required('Select experience level'),
    phone: Yup.string().required('Phone is required'),
    location: Yup.string().required('Location is required'),
    description: Yup.string().required('Description is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      closingDate: '',
      level: '',
      phone: '',
      location: '',
      description: '',
    },
    validationSchema,
    onSubmit: (values) => {
      const newJob = {
        id: Date.now(),
        name: "Admin User",
        name2: values.title,
        email: "admin@work.com",
        city: values.location,
        city2: values.location,
        category: "Backend",
        level: values.level,
        phone: values.phone,
        status: "ACTIVE",
        img: "https://i.pravatar.cc/150?u=admin"
      };

      dispatch(addUser(newJob));
      onCancel();
    },
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <nav className="flex items-center gap-2 text-gray-400 text-sm mb-8 cursor-pointer">
        <span onClick={onCancel} className="hover:text-slate-900 font-semibold transition-colors">Admin</span>
        <ChevronRight size={14} />
        <span onClick={onCancel} className="hover:text-slate-900 font-semibold transition-colors">Job Ads</span>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-semibold">New job</span>
      </nav>

      <form onSubmit={formik.handleSubmit}>
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-[42px] font-bold text-slate-800">Details</h1>
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="border-[#2196F3] text-[#2196F3] hover:bg-blue-50 h-12 px-10 rounded-md font-bold uppercase"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#2196F3] hover:bg-[#1976D2] text-white h-12 px-12 rounded-md font-bold uppercase shadow-md"
            >
              Save
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <div className="space-y-1">
            <Input
              name="title"
              placeholder="Title"
              onChange={formik.handleChange}
              value={formik.values.title}
              className={`h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6 ${formik.touched.title && formik.errors.title ? 'border-red-500' : ''}`}
            />
          </div>
          <div className="space-y-1">
            <Input
              name="closingDate"
              type="date"
              onChange={formik.handleChange}
              value={formik.values.closingDate}
              className={`h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6 text-gray-500 ${formik.touched.closingDate && formik.errors.closingDate ? 'border-red-500' : ''}`}
            />
          </div>
          <div className="space-y-1">
            <Select onValueChange={(value) => formik.setFieldValue('level', value)}>
              <SelectTrigger style={{ height: '64px' }} className="w-full bg-white border-gray-300 rounded-lg text-lg px-6">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Junior">Junior</SelectItem>
                <SelectItem value="Middle">Middle</SelectItem>
                <SelectItem value="Senior">Senior</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Input
              name="phone"
              placeholder="Phone number"
              onChange={formik.handleChange}
              value={formik.values.phone}
              className="h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6"
            />
          </div>
          <div className="md:col-span-2">
            <Input
              name="location"
              placeholder="Location"
              onChange={formik.handleChange}
              value={formik.values.location}
              className="h-[64px] bg-white border-gray-300 rounded-lg text-lg px-6"
            />
          </div>
          <div className="md:col-span-2">
            <Textarea
              name="description"
              placeholder="Description"
              onChange={formik.handleChange}
              value={formik.values.description}
              className="min-h-[200px] bg-white border-gray-300 rounded-lg text-lg p-6 resize-none"
            />
          </div>
        </div>
      </form>
    </div>
  );
}