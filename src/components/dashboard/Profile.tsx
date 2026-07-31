import { Mail, MapPin, User } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface User {
  name: string;
  avatar?: string;
  role?: string;
  bio?: string;
  location?: string;
  email?: string;
  verified?: boolean;
}

interface UserProfile1Props {
  user?: User;
  className?: string;
}

const UserProfile1 = ({
  user = {
    name: "Alex Morgan",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar/avatar8.jpg",
    role: "Senior Product Designer",
    bio: "Crafting intuitive digital experiences with a focus on accessibility and user delight. Previously at Figma and Stripe.",
    location: " Tehran ,Iran",
    // email: "alex.morgan@email.com",
    // verified: true,
  },
  className,
}: UserProfile1Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container flex justify-center">
        <Card className="w-1/2 h-[200px]  text-center">
          <CardHeader className="pb-0">
            <div className="flex flex-row items-center gap-4">
              <Avatar className="size-12">
                <AvatarImage
                  src={user.avatar}
                  alt={user.name}
                  className="object-cover"
                />
                {/* <AvatarFallback className="text-2xl font-semibold">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback> */}
              </Avatar>
              <div className="space-y-1">
                <div className="flex items-center justify-center gap-5">
                  <h3 className="text-md font-semibold  ">Ali Ahmadi</h3>
                  {user.verified && (
                    <Badge
                      variant="secondary"
                      className="text-sm bg-purple-200 text-purple-700"
                    >
                      Premium
                    </Badge>
                  )}
                </div>
                {user.role && (
                  <p className="text-xs text-muted-foreground">{user.role}</p>
                )}
                <CardContent className="">
                  <div className="flex flex-col items-start gap-2 text-sm text-muted-foreground ">
                    {user.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="size-2.5" />

                        <span>{user.location}</span>
                      </div>
                    )}
                    {/* {user.email && (
                <div className="flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  <span>{user.email}</span>
                </div>
              )} */}
                  </div>
                </CardContent>
              </div>
            </div>
          </CardHeader>
          <CardFooter className="flex gap-2">
            <Button variant="outline" className="flex-1">
              <User />
              Edit Profile
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export { UserProfile1 };
