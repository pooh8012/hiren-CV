"use client";

import {
  Briefcase,
  Calendar,
  MapPin,
  Trophy,
  Star,
  ChefHat,
} from "lucide-react";
import { Section, SectionHeader } from "../ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { experienceData, achievements } from "../../data/experienceData";

export const ExperienceSection = () => {
  const getExperienceIcon = (type) => {
    switch (type) {
      case "Current Position":
        return "🍳";
      case "Leadership Role":
        return "👨‍🍳";
      case "Specialist Role":
        return "🥘";
      case "Development Role":
        return "📈";
      case "Industrial Experience":
        return "🎓";
      default:
        return "💼";
    }
  };

  const getExperienceColor = (type) => {
    switch (type) {
      case "Current Position":
        return "success";
      case "Leadership Role":
        return "primary";
      case "Specialist Role":
        return "accent";
      case "Development Role":
        return "secondary";
      case "Industrial Experience":
        return "warning";
      default:
        return "primary";
    }
  };

  return (
    <Section id="experience" background="white" padding="lg">
      <SectionHeader
        subtitle="Professional Journey"
        title="Work Experience"
        description="A progressive career in hospitality and culinary arts with consistent growth and leadership"
      />

      {/* Career Timeline */}
      <div className="space-y-8 mb-12">
        {experienceData.map((experience, index) => (
          <Card key={experience.id} padding="lg" hover className="relative">
            {/* Timeline connector */}
            {index !== experienceData.length - 1 && (
              <div className="absolute left-8 top-20 w-0.5 h-16 bg-gray-200 hidden md:block"></div>
            )}

            <CardContent>
              <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
                {/* Icon and Badge */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-2xl">
                      {getExperienceIcon(experience.type)}
                    </span>
                  </div>
                  <Badge
                    variant={getExperienceColor(experience.type)}
                    size="sm"
                    className="hidden md:inline-flex"
                  >
                    {experience.type}
                  </Badge>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div>
                      <CardTitle className="text-xl mb-1">
                        {experience.title}
                      </CardTitle>
                      <div className="flex items-center text-gray-600 mb-2">
                        <Briefcase className="w-4 h-4 mr-2" />
                        <span className="font-medium">
                          {experience.company}
                        </span>
                        <span className="mx-2">•</span>
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm">{experience.period}</span>
                      </div>
                    </div>
                    <Badge
                      variant={getExperienceColor(experience.type)}
                      className="lg:ml-4 mt-2 lg:mt-0 self-start"
                    >
                      {experience.type}
                    </Badge>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {experience.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Key Responsibilities:
                    </h4>
                    <ul className="text-gray-700 text-sm space-y-1">
                      {experience.responsibilities.map(
                        (responsibility, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-primary-600 mr-2 mt-0.5">
                              •
                            </span>
                            <span>{responsibility}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Skills Developed:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" size="sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements & Business */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Career Achievements */}
        <Card padding="lg" hover>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
              Career Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{achievement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Business Ownership */}
        <Card padding="lg" hover>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ChefHat className="w-5 h-5 mr-2 text-primary-600" />
              Business Ownership
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-primary-50 rounded-lg">
                <h4 className="font-semibold text-primary-700 mb-2">
                  JAI KHODIYAR FABRICATORS
                </h4>
                <p className="text-gray-700 text-sm mb-3">
                  Successfully managing and operating a fabrication business,
                  demonstrating entrepreneurial skills alongside culinary
                  career.
                </p>
                <div className="space-y-2">
                  <Badge variant="primary" size="sm">
                    Business Owner
                  </Badge>
                  <Badge variant="accent" size="sm">
                    Management
                  </Badge>
                  <Badge variant="secondary" size="sm">
                    Operations
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">
                  Business Skills:
                </h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-0.5">•</span>
                    <span>Strategic planning and business development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-0.5">•</span>
                    <span>Financial management and budgeting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-0.5">•</span>
                    <span>Client relationship management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-0.5">•</span>
                    <span>Team leadership and operations oversight</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};
