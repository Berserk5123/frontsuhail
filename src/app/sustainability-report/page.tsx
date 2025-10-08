"use client"

import { useState } from "react";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Building2, Cloud, Download, Droplets, Factory, Leaf, Recycle, Waves, Wind, Zap, AlertTriangle, Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const stats = [
    { title: "Energy Used (kWh)", value: "1,250,300", icon: Zap },
    { title: "Water Consumed (L)", value: "5,800,600", icon: Droplets },
    { title: "CO₂ Emissions (kg)", value: "950,000", icon: Cloud },
    { title: "Noise Level (dB)", value: "65", icon: Waves },
    { title: "Air Quality Index", value: "42", icon: Wind },
    { title: "Incidents Logged", value: "12", icon: AlertTriangle },
];

const sdgs = [
    { title: "Industry, Innovation & Infrastructure", sdg: 9, value: 75, icon: Factory, color: "bg-yellow-400" },
    { title: "Sustainable Cities & Communities", sdg: 11, value: 90, icon: Building2, color: "bg-yellow-400" },
    { title: "Responsible Consumption & Production", sdg: 12, value: 60, icon: Recycle, color: "bg-yellow-400" },
    { title: "Climate Action", sdg: 13, value: 100, icon: Leaf, color: "bg-accent" },
];

export default function SustainabilityReportPage() {
    const [date, setDate] = useState<DateRange | undefined>();

    return (
        <>
            <Header />
            <main className="flex-1">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
                            Sustainability & ESG Report
                        </h1>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={cn(
                                        "w-full sm:w-[300px] justify-start text-left font-normal",
                                        !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date?.from ? (
                                        date.to ? (
                                            <>
                                                {format(date.from, "LLL dd, y")} -{" "}
                                                {format(date.to, "LLL dd, y")}
                                            </>
                                        ) : (
                                            format(date.from, "LLL dd, y")
                                        )
                                    ) : (
                                        <span>Pick a date range</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="end">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>


                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {stats.map((stat, index) => (
                            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                                    <stat.icon className="h-5 w-5 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-4xl font-bold font-headline">{stat.value}</div>
                                </CardContent>
                            </Card>
                        ))}
                    </section>

                    <section className="mb-12">
                        <h2 className="font-headline text-2xl font-bold tracking-tight mb-6">
                            SDG Progress
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {sdgs.map((sdg) => (
                                <Card key={sdg.sdg} className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300">
                                    <CardHeader>
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                                                <sdg.icon className="h-6 w-6" />
                                            </div>
                                            <CardTitle className="font-headline leading-tight">SDG {sdg.sdg}: {sdg.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-grow flex flex-col justify-end">
                                        <div className="text-right font-bold text-lg mb-2">{sdg.value}%</div>
                                        <Progress value={sdg.value} indicatorClassName={sdg.color} />
                                        <p className="text-xs text-muted-foreground mt-2 text-right">
                                            {sdg.value === 100 ? "Achieved" : "In Progress"}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section className="bg-card p-8 rounded-lg shadow-lg">
                        <div className="grid md:grid-cols-3 gap-8 items-center">
                            <div className="md:col-span-2">
                                <h2 className="font-headline text-2xl font-bold tracking-tight mb-4">
                                    Sustainability Highlights
                                </h2>
                                <p className="text-muted-foreground max-w-prose">
                                    This year, we've achieved a remarkable 15% reduction in CO₂ emissions through optimized logistics and renewable energy adoption. Our innovative water reuse program has successfully recycled over 2 million liters, significantly reducing our dependency on fresh water sources. These efforts underscore our commitment to climate action and responsible resource management.
                                </p>
                            </div>
                            <div className="flex justify-center md:justify-end">
                                <Button size="lg" className="h-auto py-4 px-8 text-lg bg-accent hover:bg-accent/90">
                                    <Download className="mr-3 h-6 w-6" />
                                    Download ESG Report
                                </Button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
