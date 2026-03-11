"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function HelpPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-gray-900">How can we help?</h1>
                <p className="text-gray-500">Browse FAQs or contact support.</p>
            </div>

            <Card className="border-none shadow-sm">
                <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How do I create a new project?</AccordionTrigger>
                            <AccordionContent>
                                You can create a new project from the Dashboard by clicking the "Add Project" button in the top right corner.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Can I invite members to my team?</AccordionTrigger>
                            <AccordionContent>
                                Yes, go to the Team page and click "Invite Member". You'll need their email address.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Is the data real-time?</AccordionTrigger>
                            <AccordionContent>
                                Yes, tasks and chat messages update in real-time across all connected devices.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-800">
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">Still need help?</h4>
                        <p className="text-sm text-emerald-700 dark:text-emerald-300">Our support team is available 24/7.</p>
                    </div>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
                        <Mail className="w-4 h-4" /> Contact Support
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
