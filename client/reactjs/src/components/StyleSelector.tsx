import React from 'react'
import type { ThumbnailStyle } from '../assets/assets';
import { CpuIcon, ImageIcon, PenToolIcon, SquareIcon,SparkleIcon, ChevronDownIcon} from 'lucide-react';
import { style } from 'motion/react-client';

const StyleSelector = ({ value, onChange,isOpen,setIsOpen }: { value: ThumbnailStyle; onChange: (style: ThumbnailStyle) => void ;isOpen: boolean; setIsOpen: (open: boolean) => void }) => {

    const styleDescriptons: Record<ThumbnailStyle, string> = {
        'Bold & Graphic': 'High contrast, vibrant colors, and strong typography for maximum impact.',
        'Clean & Minimal': 'Simple layouts with ample white space, subtle colors, and elegant typography.',
        'Illustrative': 'Hand-drawn or digitally created illustrations that add a unique and artistic touch.',
        'Photo-Realistic': 'Lifelike images with attention to detail, lighting, and textures for a realistic appearance.',
        'Tech & Futuristic': 'Sleek designs with metallic textures, neon accents, and modern typography for a cutting-edge look.',
    }

     const styleIcons: Record<ThumbnailStyle,React.ReactNode> = {
        'Bold & Graphic': <SparkleIcon className='h-4 w-4'/>,
        'Clean & Minimal': <SquareIcon className='h-4 w-4'/>,
        'Illustrative': <PenToolIcon className='h-4 w-4'/>,
        'Photo-Realistic': <ImageIcon className="h-4 w-4"/>,
        'Tech & Futuristic': <CpuIcon className="h-4 w-4"/>,
    }
  return (
    <div className='relative space-y-3 dark'>
        <label className='block text-sm font-medium text-zinc-200'>Thumbnail Style</label>
          <button type='button' onClick={() => setIsOpen(!isOpen)} className='flex w-full items-center justifty-between rounded-md border px-4 py-3   text-left transition bg-white/8 border-white/10 text-zinc-200 hover:bg-white/12'>
            <div className='space-y-1'>
            <div className='flex items-center gap-2 font-medium'>
                {styleIcons[value]}
                <span>{value}</span>
            </div>
            <p className='text-xs text-zinc-400'>
              {styleDescriptons[value]}
            </p>
            </div>
            <ChevronDownIcon  className={['h-5 w-5 text-zinc-400 transition-transform',isOpen && 'rotate-180'].join('')}/>
          </button>
          {isOpen && (
            <div className='absolute bottom-0 mt-1 w-full rounded-md bg-black/20 border border-white/12 shadow-lg z-50 backdrop-blur-3xl'>
              {Object.keys(styleDescriptons).map((styleOption) => (
                <button
                  key={styleOption}
                  type='button'
                  onClick={() => {
                    onChange(styleOption as ThumbnailStyle);
                    setIsOpen(false);
                  }}
                  className='flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-black/30'
                >
                  {styleIcons[styleOption as ThumbnailStyle]}
                  <span>{styleOption}</span>
                </button>
              ))}
            </div>
          )}
    </div>
  )
}

export default StyleSelector