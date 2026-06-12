import React from 'react'
import { banglaNames, baseUrl } from '../lib/library';

const SurahList = async () => {
      const apiUrl = baseUrl()+"?lang=bn";
      const res = await  fetch(apiUrl);
      const data = await res.json();
      const surahs = data.surahs;
      const bnNameList = await banglaNames();
    
  return (
    <main>
      
        <ul>
          {surahs.map((surah) => (
            <li key={surah.id}>
              <div className="relative">
              <h3>{bnNameList[Number(surah.id)-1].name}</h3>
              <p>{surah.translation}</p>
              <p className='absolute top-4 right-4 cursor-pointer text-green-300'>▶❚❚</p>
              </div>
              <hr />
            </li>
          ))}
        </ul>
    </main>
  )
}

export default SurahList