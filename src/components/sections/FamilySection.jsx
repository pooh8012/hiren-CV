"use client";

import { Users, Heart, Home, MapPin } from "lucide-react";
import { Section, SectionHeader } from "../ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { personalData } from "../../data/personalData";

export const FamilySection = () => {
  const familyMembers = [
    {
      name: personalData.family.father.name,
      relation: "Father",
      occupation: personalData.family.father.occupation,
      icon: "👨‍💼",
      description:
        "Experienced business owner with strong values and work ethic",
    },
    {
      name: personalData.family.mother.name,
      relation: "Mother",
      occupation: personalData.family.mother.occupation,
      icon: "👩",
      description:
        "Loving homemaker who maintains family traditions and values",
    },
    {
      name: personalData.family.sister.name,
      relation: personalData.family.sister.relation,
      occupation: "Student/Professional",
      icon: "👩‍🎓",
      description: "Supportive younger sister with bright future ahead",
    },
  ];

  return (
    <Section id="family" background="accent" padding="lg">
      <SectionHeader
        subtitle="Family Background"
        title="Family Details"
        description="A close-knit family rooted in traditional values and mutual respect"
      />

      {/* Family Overview */}
      <div className="mb-12">
        <Card padding="lg" hover className="bg-white/80 backdrop-blur-sm">
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-primary-700 mb-4 flex items-center">
                  <Home className="w-5 h-5 mr-2" />
                  Family Background
                </h3>
                <div className="space-y-3 text-gray-700">
                  <p>
                    We are a traditional Gujarati family with strong cultural
                    values and modern outlook. Our family believes in
                    maintaining the perfect balance between tradition and
                    progress.
                  </p>
                  <p>
                    We value education, hard work, respect for elders, and
                    maintaining strong family bonds. Our family has always
                    encouraged individual growth while staying rooted in our
                    cultural heritage.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary-700 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Family Locations
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
                    <span className="text-gray-700">Native Place</span>
                    <Badge variant="primary">{personalData.nativePlace}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
                    <span className="text-gray-700">Current Residence</span>
                    <Badge variant="secondary">
                      {personalData.currentLocation}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Family Members */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {familyMembers.map((member, index) => (
          <Card
            key={index}
            padding="lg"
            hover
            className="bg-white/90 backdrop-blur-sm"
          >
            <CardHeader>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">{member.icon}</span>
                </div>
                <CardTitle className="text-center">{member.name}</CardTitle>
                <Badge variant="accent" size="sm" className="mt-2">
                  {member.relation}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-3">
                <p className="font-medium text-gray-800">{member.occupation}</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Family Values */}
      <Card padding="lg" hover className="bg-white/80 backdrop-blur-sm">
        <CardContent>
          <h3 className="text-xl font-semibold text-primary-700 mb-6 flex items-center justify-center">
            <Heart className="w-5 h-5 mr-2" />
            Family Values & Traditions
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">🙏</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Spirituality</h4>
              <p className="text-sm text-gray-600">
                Regular prayers and spiritual practices
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">🤝</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Respect</h4>
              <p className="text-sm text-gray-600">
                Mutual respect and understanding
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">📚</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Education</h4>
              <p className="text-sm text-gray-600">
                Emphasis on learning and growth
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">💼</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Hard Work</h4>
              <p className="text-sm text-gray-600">
                Dedication and perseverance
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Section>
  );
};
