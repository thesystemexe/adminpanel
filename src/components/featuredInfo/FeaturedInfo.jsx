import React from "react";
import "./FeaturedInfo.css";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

const FeaturedInfo = () => {
  return (
    <div className="featuredInfo">
      <div className="featuredInfoItem">
        <span className="featuredInfoTitle">Revanue</span>
        <div className="featuredInfoMoney">
          <span className="featuredInfoSales">$2,415</span>
          <span className="featuredInfoRate">-11.4</span>
          <ArrowDownwardIcon className="featuredIcon negative" />
        </div>
        <span className="featuredSub">Compared to last month</span>
      </div>
      <div className="featuredInfoItem">
        <h3 className="featuredInfoTitle">Sales</h3>
        <div className="featuredInfoMoney">
          <span className="featuredInfoSales">$2,415</span>
          <span className="featuredInfoRate">-11.4</span>
          <ArrowDownwardIcon className="featuredIcon negative" />
        </div>
        <span className="featuredSub">Compared to last month</span>
      </div>
      <div className="featuredInfoItem">
        <h3 className="featuredInfoTitle">Cost</h3>
        <div className="featuredInfoMoney">
          <span className="featuredInfoSales">$2,415</span>
          <span className="featuredInfoRate">11.4</span>
          <ArrowDownwardIcon className="featuredIcon" />
        </div>
        <span className="featuredSub">Compared to last month</span>
      </div>
    </div>
  );
};

export default FeaturedInfo;
