import { cn } from "cn"


type ChevronLeftIconProps ={
    className?:string
}

function ChevronLeftIcon({className}:ChevronLeftIconProps){
    return   <svg className={cn("w-6.25 h-7.5 rtl:-scale-x-100 ",className)}
     viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="16.2468" y1="27.5592" x2="2.43401" y2="14.1724" className="stroke-white" />
                <line x1="16.5271" y1="0.347956" x2="3.14094" y2="14.1614" className="stroke-white" />
            </svg>
}

export default ChevronLeftIcon