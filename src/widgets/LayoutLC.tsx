import { useState } from 'react'
import IconButton from '@/entities/header/IconButton'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { Icon, ShoppingCart, User, ChevronRight } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function LayoutLC() {
  //   const [itemCount, setitemCount] = useState(12)

  return (
    <>
      <div className='w-[1532px] bg-white p-10 rounded-[5rem] my-10 '>
        <main className='w-[1460px] flex flex-col px-30  py-10'>
          <div class="grid grid-cols-[1.85fr_1fr] gap-4 w-full">
            <div class="">
              {/* <h1>Личный кабинет</h1> */}
              <h1 className='text-5xl text-[3.45rem] mt-[1px] ml-[-2px] text-blue-800'><b>Личный кабинет</b></h1>
              <p className='mt-6 text-[1.1rem]/[1.4rem] tracking-[.011em]'>В частности, разбавленное изрядной долей эмпатии, рациональное мышление предоставляет широкие возможности для экспериментов, поражающих по своей масштабности и грандиозности.</p>
            </div>
            <div class="">
              <button className={`menu-button w-full justify-center rounded-full border-4 border-indigo-500 py-3 px-11 mt-3 text-sky-800 text-xl flex items-center`}>Перейти в раздел поддержки<ChevronRight /></button>
            </div>
          </div>
          <Tabs defaultValue="account">
            <TabsList className="w-full mt-22">
              <TabsTrigger value="account" className="data-[state=active]:bg-sky-600 rounded-full p-6 text-xl text-white"
              >Заказы</TabsTrigger>
              <TabsTrigger value="password">Избранное</TabsTrigger>
              <TabsTrigger value="password">Персональные данные</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className='flex pt-12 gap-5'>
              <Select defaultValue="light">
                <SelectTrigger className="w-[285px] rounded-full px-5 py-3">
                  <SelectValue placeholder="Theme"  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Сортировать по дате</SelectItem>
                  <SelectItem value="dark">Сортировать по дате</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="light">
                <SelectTrigger className="w-[285px] rounded-full">
                  <SelectValue placeholder="Theme"  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Сортировать по статусу</SelectItem>
                  <SelectItem value="dark">Сортировать по дате</SelectItem>
                </SelectContent>
              </Select>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}