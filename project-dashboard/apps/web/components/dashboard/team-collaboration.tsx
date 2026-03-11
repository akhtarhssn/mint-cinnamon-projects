import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const members = [
    {
        name: "Alexandra Deff",
        email: "tmichael20@mail.com", // Placeholder
        role: "Working on Github Project Repository",
        status: "Completed",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    },
    {
        name: "Edwin Adenike",
        email: "e@example.com",
        role: "Working on Integrate User Authentication System",
        status: "In Progress",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    },
    {
        name: "Isaac Oluwatemilorun",
        email: "i@example.com",
        role: "Working on Develop Search and Filter Functionality",
        status: "Pending",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d",
    },
    {
        name: "David Oshodi",
        email: "d@example.com",
        role: "Working on Responsive Layout for Homepage",
        status: "In Progress",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d", // Reusing avatar for variation
    },
];

export function TeamCollaboration() {
    return (
        <Card className="border-none shadow-sm h-full">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-medium text-gray-700">Team Collaboration</CardTitle>
                <Button variant="outline" size="sm" className="rounded-full text-xs h-7">
                    + Add Member
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {members.map((member, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-800 truncate">{member.name}</h4>
                            <p className="text-[10px] text-gray-500 truncate">
                                <span className="text-gray-400">Working on</span> {member.role.replace("Working on ", "")}
                            </p>
                        </div>
                        <Badge
                            variant="outline"
                            className={cn(
                                "text-[10px] font-normal border-none px-2 py-0.5 rounded",
                                member.status === "Completed" && "bg-emerald-50 text-emerald-600",
                                member.status === "In Progress" && "bg-amber-50 text-amber-600",
                                member.status === "Pending" && "bg-red-50 text-red-600",
                            )}
                        >
                            {member.status}
                        </Badge>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
