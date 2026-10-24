import { cn } from "cn"

type ChevronRightIconProps = {
    className?:string
}

 const ChevronRightIcon=({className}:ChevronRightIconProps)=> <svg 
 className={cn("w-6.25 h-7.5 rtl:-scale-x-100",className)} viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="7.95595" y1="2.4222" x2="21.7687" y2="15.809" className="stroke-white" />
                <line x1="7.67567" y1="29.6335" x2="21.0618" y2="15.8201" className="stroke-white" />
            </svg>


export default ChevronRightIcon