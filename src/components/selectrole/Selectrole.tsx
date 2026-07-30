import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Avatarhandler from "../Avater/Avatarmian"


function SelectRole(){
            const items = [
  { label: "Student", value: "Student" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
]
    return(


<Select items={items}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      {items.map((item) => (
        <SelectItem key={item.value} value={item.value}>
          {item.label}
          <Avatarhandler />
        </SelectItem>
      ))}
    </SelectGroup>
  </SelectContent>
</Select>
    )
}


export default SelectRole