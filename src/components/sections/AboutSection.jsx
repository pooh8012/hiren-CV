"use client";

import {
  Calendar,
  MapPin,
  GraduationCap,
  Building,
  Languages,
  User,
} from "lucide-react";
import { Section, SectionHeader } from "../ui/Section";
import { Card, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { personalData } from "../../data/personalData";

export const AboutSection = () => {
  const personalDetails = [
    {
      icon: User,
      label: "Full Name",
      value: personalData.name,
    },
    {
      icon: Calendar,
      label: "Date of Birth",
      value: `${personalData.dateOfBirth} (Age: ${personalData.age})`,
    },
    {
      icon: MapPin,
      label: "Current Location",
      value: personalData.currentLocation,
    },
    {
      icon: MapPin,
      label: "Native Place",
      value: personalData.nativePlace,
    },
    {
      icon: GraduationCap,
      label: "Education",
      value: personalData.education,
    },
    {
      icon: Building,
      label: "Business",
      value: personalData.business,
    },
  ];

  return (
    <Section id="about" background="white" padding="lg">
      <SectionHeader
        subtitle="Personal Information"
        title="About Me"
        description="A dedicated professional chef with strong family values and entrepreneurial spirit"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Personal Summary */}
        <div className="space-y-6">
          <Card padding="lg" hover>
            <CardContent>
              <h3 className="text-xl font-semibold text-primary-700 mb-4">
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {personalData.summary}
              </p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Key Qualities
                  </h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>
                      • Passionate about culinary excellence and innovation
                    </li>
                    <li>• Strong leadership and team management skills</li>
                    <li>
                      • Entrepreneurial mindset with business ownership
                      experience
                    </li>
                    <li>• Deep respect for family values and traditions</li>
                    <li>• Multilingual communication abilities</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    Languages
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {personalData.languages.map((language) => (
                      <Badge key={language} variant="primary" size="sm">
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Details */}
        <div className="space-y-6">
          <Card padding="lg" hover>
            <CardContent>
              <h3 className="text-xl font-semibold text-primary-700 mb-6">
                Personal Details
              </h3>
              <div className="space-y-4">
                {personalDetails.map((detail, index) => {
                  const IconComponent = detail.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">
                          {detail.label}
                        </p>
                        <p className="text-gray-800 font-medium">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card padding="lg" hover>
            <CardContent>
              <h3 className="text-xl font-semibold text-primary-700 mb-4">
                Additional Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Rashi</span>
                  <span className="font-medium text-gray-800">
                    {personalData.rashi}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Height</span>
                  <span className="font-medium text-gray-800">
                    {personalData.height}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">College</span>
                  <span className="font-medium text-gray-800">
                    {personalData.college}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Education Period</span>
                  <span className="font-medium text-gray-800">
                    {personalData.educationPeriod}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-12">
        <Card padding="lg" hover>
          <CardContent>
            <h3 className="text-xl font-semibold text-primary-700 mb-6">
              Professional Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {personalData.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="justify-center py-2"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};
