import React from "react";
import Section from "../../components/ui/Section";
import { FiTrendingUp } from "react-icons/fi";
import Tag from "../../components/ui/Tag";
import Badge from "../../components/ui/Badge";
import { FiTrendingDown } from "react-icons/fi";



const TrendingPage = () => {
  const topicData = {
    timeframe: "Last 7 Days",
    count: 10,
    results: [
      {
        rank: 1,
        topic: "Artificial Intelligence",
        slug: "artificial-intelligence",
        search_volume: 125000,
        previous_volume: 85000,
        growth_percentage: 47.06,
        trending_score: 98.5,
      },
      {
        rank: 2,
        topic: "Web Development",
        slug: "web-development",
        search_volume: 42000,
        previous_volume: 60000,
        growth_percentage: -30.0,
        trending_score: 92.4,
      },
      {
        rank: 3,
        topic: "React 19",
        slug: "react-19",
        search_volume: 98000,
        previous_volume: 72000,
        growth_percentage: 36.11,
        trending_score: 89.7,
      },
      {
        rank: 4,
        topic: "Cybersecurity",
        slug: "cybersecurity",
        search_volume: 65000,
        previous_volume: 80000,
        growth_percentage: -18.75,
        trending_score: 85.3,
      },
      {
        rank: 5,
        topic: "Machine Learning",
        slug: "machine-learning",
        search_volume: 76000,
        previous_volume: 62000,
        growth_percentage: 22.58,
        trending_score: 82.6,
      },
      {
        rank: 6,
        topic: "Blockchain Technology",
        slug: "blockchain-technology",
        search_volume: 45000,
        previous_volume: 45000,
        growth_percentage: 0,
        trending_score: 78.9,
      },
      {
        rank: 7,
        topic: "Cloud Computing",
        slug: "cloud-computing",
        search_volume: 36000,
        previous_volume: 45000,
        growth_percentage: -20.0,
        trending_score: 74.2,
      },
      {
        rank: 8,
        topic: "Data Science",
        slug: "data-science",
        search_volume: 52000,
        previous_volume: 40000,
        growth_percentage: 30.0,
        trending_score: 70.8,
      },
      {
        rank: 9,
        topic: "Virtual Reality",
        slug: "virtual-reality",
        search_volume: 18000,
        previous_volume: 30000,
        growth_percentage: -40.0,
        trending_score: 65.5,
      },
      {
        rank: 10,
        topic: "Mobile App Development",
        slug: "mobile-app-development",
        search_volume: 41000,
        previous_volume: 36000,
        growth_percentage: 13.89,
        trending_score: 61.3,
      },
    ],
  };
  return (
    <>
      <Section
        title={
          <>
            <span className="text-2xl flex items-center gap-2">
              <FiTrendingUp />
              <p>Trending & Popular</p>
            </span>
          </>
        }
        subtitle={"See what Nepal is searching for. Updated daily."}
      >
        <div className=" py-2 flex flex-col  gap-3 md:flex-row md:gap-6">
          <div className="flex gap-1">
            <Tag>Today</Tag>
            <Tag tagType="selected">This week</Tag>
            <Tag>This month</Tag>
          </div>

          <div className="flex gap-3 flex-wrap md:flex-nowrap md:gap-1">
            <Tag tagType="selected">All</Tag>
            <Tag>Trending</Tag>
            <Tag>popular</Tag>
            <Tag>Categories</Tag>
            <Tag>Tags</Tag>
          </div>
        </div>

        <div className="grid grid-cols-3 items-center gap-2">
          <div className="card mt-2 col-span-3">
            <div className="flex justify-between border-b border-b-gray-200 pb-3">
              <p className="font-bold text-xl">Top searches</p>
              <p className="text-[14px] text-gray-400 pr-4">Volume . growth</p>
            </div>

            {topicData.results.map((data, index) => {
              return (
                <div key={index} className="flex justify-between items-center border-b border-b-gray-200 py-3 px-2">
                  <div className="flex items-center gap-5">
                    <p className="font-semibold">{data.rank}</p>
                    <div className="pr-2">
                      <p className="font-bold text-[12px]">{data.topic}</p>
                      <p className="text-[12px] text-gray-400">{data.search_volume} searches</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-center pr-4">
                    {
                      (data.growth_percentage >= 0)?
                      <div className="text-green-500"><FiTrendingUp size={25} /></div>:
                      <div className="text-red-500"><FiTrendingDown size={25} /></div>
                    }
                    <Badge badgeType={`${data.growth_percentage >=0 ? "published":"rejected"} `}>
                      {data.growth_percentage}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>
      </Section>
    </>
  );
};

export default TrendingPage;
