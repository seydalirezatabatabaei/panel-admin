export default function AHeader() {
  return (
    <div className="flex flex-col items-start">
      <h1 className="text-2xl mt-5 mb-4 leading-tight font-bold text-foreground">
       <p className="text-mauve-950">Assignments</p> 
      </h1>
      <p className="mt-1 text-[13px] text-muted-foreground">
        View and manage your assignments.
      </p>
    </div>
  );
}
