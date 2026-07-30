import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"



function Notification() {

    return(
        <div className="relative">
            <Badge className="bg-purple-50 rounded-full text-purple-700 dark:bg-purple-950 dark:text-purple-300 absolute -top-3">
        3
      </Badge>
           <Bell className="w-7 h-7" />
        </div>
    )
    
}

export default Notification