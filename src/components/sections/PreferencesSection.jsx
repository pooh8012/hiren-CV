"use client";

import {
  Heart,
  Users,
  GraduationCap,
  Home,
  Star,
  Sparkles,
} from "lucide-react";
import { Section, SectionHeader } from "../ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { personalData } from "../../data/personalData";

export const PreferencesSection = () => {
  const preferences = [
    {
      icon: Heart,
      title: "Nature & Personality",
      description: personalData.partnerPreferences.nature,
      details: [
        "Kind-hearted and compassionate",
        "Understanding and supportive",
        "Good sense of humor",
        "Positive outlook on life",
        "Emotionally mature and stable",
      ],
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      icon: GraduationCap,
      title: "Education & Career",
      description: personalData.partnerPreferences.education,
      details: [
        "Well-educated (Graduate or above)",
        "Career-oriented but family-focused",
        "Professional growth mindset",
        "Supportive of mutual career goals",
        "Open to learning and development",
      ],
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Users,
      title: "Family Values",
      description: personalData.partnerPreferences.values,
      details: [
        "Strong family values and traditions",
        "Respectful towards elders",
        "Close-knit family background",
        "Cultural awareness and pride",
        "Balance between modern and traditional",
      ],
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Home,
      title: "Family Background",
      description: personalData.partnerPreferences.family,
      details: [
        "Well-established family",
        "Similar cultural background",
        "Good moral values",
        "Supportive family environment",
        "Open-minded and progressive",
      ],
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const idealQualities = [
    { quality: "Caring & Loving", icon: "💝" },
    { quality: "Family-Oriented", icon: "👨‍👩‍👧‍👦" },
    { quality: "Well-Educated", icon: "🎓" },
    { quality: "Understanding", icon: "🤝" },
    { quality: "Supportive", icon: "🫂" },
    { quality: "Traditional Values", icon: "🙏" },
    { quality: "Modern Outlook", icon: "🌟" },
    { quality: "Good Nature", icon: "😊" },
  ];

  return (
    <Section id="preferences" background="gradient" padding="lg">
      <SectionHeader
        subtitle="Life Partner"
        title="Partner Preferences"
        description="Looking for a life partner who shares similar values and vision for a happy future together"
      />

      {/* Main Preferences */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {preferences.map((preference, index) => {
          const IconComponent = preference.icon;
          return (
            <Card
              key={index}
              padding="lg"
              hover
              className="bg-white/90 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-12 h-12 ${preference.bgColor} rounded-lg flex items-center justify-center`}
                  >
                    <IconComponent className={`w-6 h-6 ${preference.color}`} />
                  </div>
                  <CardTitle>{preference.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4 font-medium">
                  {preference.description}
                </p>
                <div className="space-y-2">
                  {preference.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <Star
                        className={`w-4 h-4 ${preference.color} mt-0.5 flex-shrink-0`}
                      />
                      <span className="text-gray-600 text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div> */}

      {/* Ideal Qualities */}
      <Card padding="lg" hover className="bg-white/80 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center">
            <Sparkles className="w-5 h-5 mr-2 text-yellow-600" />
            Ideal Qualities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {idealQualities.map((item, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-lg hover:bg-primary-50 transition-colors"
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-sm font-medium text-gray-700">
                  {item.quality}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card padding="lg" hover className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>What I Offer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Badge variant="primary" size="sm">
                  💼
                </Badge>
                <span className="text-gray-700">
                  Stable career as a professional chef
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="accent" size="sm">
                  🏢
                </Badge>
                <span className="text-gray-700">
                  Business ownership experience
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" size="sm">
                  ❤️
                </Badge>
                <span className="text-gray-700">Loving and caring nature</span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="primary" size="sm">
                  👨‍👩‍👧‍👦
                </Badge>
                <span className="text-gray-700">
                  Strong family values and support
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="accent" size="sm">
                  🎯
                </Badge>
                <span className="text-gray-700">
                  Commitment to mutual growth
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card padding="lg" hover className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Future Together</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700 text-sm leading-relaxed">
                I believe in building a relationship based on mutual respect,
                understanding, and shared dreams. Together, we can create a
                beautiful life that honors our traditions while embracing modern
                values.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🏡</span>
                  <span className="text-gray-700 text-sm">
                    Building a happy home together
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🌱</span>
                  <span className="text-gray-700 text-sm">
                    Supporting each other's growth
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🎉</span>
                  <span className="text-gray-700 text-sm">
                    Creating beautiful memories
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🤝</span>
                  <span className="text-gray-700 text-sm">
                    Partnership in all aspects of life
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};
