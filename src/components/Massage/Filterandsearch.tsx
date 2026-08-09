import { Input } from "@/components/ui/input"

import {
    NativeSelect,
    NativeSelectOption,
} from "@/components/ui/native-select"
import { Button } from "../ui/button"
import { Plus } from "lucide-react"

const FilterAndSearch = () => {
    return (
        <div className="flex justify-between px-2 mt-3 w-full">
            <Input className="w-1/4 h-12 self-start" placeholder="Search Massage ...." />
            <NativeSelect className="w-1/5 [&>select]:h-12">
                <NativeSelectOption value="">All Status</NativeSelectOption>
                <NativeSelectOption value="apple">Apple</NativeSelectOption>
                <NativeSelectOption value="banana">Banana</NativeSelectOption>
                <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
                <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
            </NativeSelect>
            <NativeSelect  className="w-1/5 [&>select]:h-12">
                <NativeSelectOption value="">All Categories</NativeSelectOption>
                <NativeSelectOption value="apple">Apple</NativeSelectOption>
                <NativeSelectOption value="banana">Banana</NativeSelectOption>
                <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
                <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
            </NativeSelect>
            <Button className="bg-indigo-600 hover:bg-indigo-700 px-12 py-6" size="lg">
                <Plus className="w-5 h-5" />
                New Message
            </Button>
        </div>

    )
}

export default FilterAndSearch