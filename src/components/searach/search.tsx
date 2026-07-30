
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input className="w-55" type="search" placeholder="Search..." />
    </Field>
  )
}
