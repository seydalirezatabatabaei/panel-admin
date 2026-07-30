import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
function Avatarhandler(){
    return(
<Avatar>
  <AvatarImage src="../src/assets/alireza.jpg" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

    )
}

export default Avatarhandler