import React from 'react'
import { IoLocationOutline } from "react-icons/io5"
import { MdMailOutline } from "react-icons/md"
import Flag from "../../assets/flag.png"

const Header = () => {
  return (
    <section className="bg-[#0A472E]">
      <div className="container mx-auto flex items-center justify-between py-2">
        
        <div className="flex items-center gap-6 text-white">
          <div className="flex items-center gap-2">
            <IoLocationOutline />
            <p>254 Lillian, Holbrook</p>
          </div>

          <div className="flex items-center gap-2">
            <MdMailOutline />
            <p>info@santizex-site.com</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-white">
          <p>facebook - behance - interest</p>

          <div className="flex items-center gap-2">
            <img src={Flag} alt="English" className="w-5 h-5" />
            <p>EN</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Header
