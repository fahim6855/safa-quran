import React from 'react'
import { banglaNames, baseUrl } from '../lib/library';
import { convertToBanglaNumerals } from '../lib/banglaNum';
import Link from 'next/link';

const SurahList = async () => {
      const apiUrl = baseUrl()+"?lang=bn";
      const res = await  fetch(apiUrl);
      const data = await res.json();
      const surahs = data.surahs;
      const bnNameList = await banglaNames();

      type Surah = {
        id:string,
        translation: string,
        total_verses: string,
        type: string
      }
    
  return (
    <main className='font-bengali my-8'>
      
        <ul>
          {surahs.map((surah:Surah, index:any) => (
            <li className='border-b border-secondary/50' key={surah.id}>
              <div className="relative py-2 px-4">

              <Link href={`#`}>
                <h3 className='text-primary text-md sm:text-lg md:text-2xl'>
                  <span className='text-md'> {bnNameList[index].banglaId}. </span>
                  {bnNameList[index].name}
                </h3>
              </Link>

              <p className='text-xs md:sm ml-6 text-base-content/80 flex gap-2'>
                 <span>{surah.translation}</span>
                 <span>আয়াত: {convertToBanglaNumerals(Number(surah.total_verses))}</span>
                 <span>{surah.type === "meccan" ? "মাক্কী" : "মাদানী"}</span>
                </p>
              <p className='absolute top-4 right-4 cursor-pointer text-primary'>
                {true ? '▶': '❚❚'}
              </p>
              </div>
            </li>
          ))}
        </ul>
    </main>
  )
}

export default SurahList