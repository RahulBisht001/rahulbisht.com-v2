"use client";
import {Icon} from "@iconify/react";
import {Tooltip} from "react-tooltip";

const skillsList = [
    {name: "Scala", icon: "skill-icons:scala-dark"},
    {name: "Java", icon: "skill-icons:java-dark"},
    {name: "JavaScript", icon: "skill-icons:javascript"},
    {name: "React", icon: "skill-icons:react-dark"},
    {name: "Next.js", icon: "skill-icons:nextjs-dark"},
    {name: "Node.js", icon: "skill-icons:nodejs-dark"},
    {name: "Python", icon: "skill-icons:python-dark"},
    {name: "Docker", icon: "skill-icons:docker"},
    {name: "AWS", icon: "skill-icons:aws-dark"},
    {name: "Redis", icon: "skill-icons:redis-dark"},
    {name: "PostgreSQL", icon: "skill-icons:postgresql-dark"},
    {name: "MySQL", icon: "skill-icons:mysql-dark"},
    {name: "MongoDB", icon: "skill-icons:mongodb"},
    {name: "Git", icon: "skill-icons:git"},
    {name: "Terraform", icon: "skill-icons:terraform-dark"},
    {name: "Linux", icon: "skill-icons:linux-dark"},
    {name: "Nginx", icon: "skill-icons:nginx"},
    {name: "RabbitMQ", icon: "skill-icons:rabbitmq-dark"},
];

const Skills = () => {
    return (
        <div className="mt-6 px-2">
            <h2 className="text-2xl font-medium my-2">Skills</h2>
            <div className="flex flex-wrap items-center gap-3">
                {skillsList.map((skill, index) => (
                    <div
                        key={index}
                        data-tooltip-id="skills-tooltip"
                        data-tooltip-content={skill.name}
                        className="rounded-none transition-all duration-300 hover:scale-110 cursor-pointer"
                    >
                        <Icon icon={skill.icon} width="40" height="40" className="transition-transform duration-300 " />
                    </div>
                ))}
            </div>

            <Tooltip
                id="skills-tooltip"
                place="top"
                className="!bg-zinc-800 !px-2 !py-1 !text-xs"
                classNameArrow="!border-zinc-800"
            />
        </div>
    );
};

export default Skills;
