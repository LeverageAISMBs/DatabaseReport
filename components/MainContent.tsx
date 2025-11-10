
import React from 'react';
import { SectionId } from '../types';
import Home from './sections/Home';
import MarketOverview from './sections/MarketOverview';
import NewRelational from './sections/NewRelational';
import EdgeAndBeyond from './sections/EdgeAndBeyond';
import SpecializedStacks from './sections/SpecializedStacks';
import DataLakehouse from './sections/DataLakehouse';
import ComparisonMatrix from './sections/ComparisonMatrix';
import FutureProspectus from './sections/FutureProspectus';

interface MainContentProps {
  activeSection: SectionId;
}

const sections: Record<SectionId, React.ComponentType> = {
    [SectionId.Home]: Home,
    [SectionId.Market]: MarketOverview,
    [SectionId.Relational]: NewRelational,
    [SectionId.Edge]: EdgeAndBeyond,
    [SectionId.Specialized]: SpecializedStacks,
    [SectionId.Lakehouse]: DataLakehouse,
    [SectionId.Matrix]: ComparisonMatrix,
    [SectionId.Future]: FutureProspectus,
};

const MainContent: React.FC<MainContentProps> = ({ activeSection }) => {
    const ActiveComponent = sections[activeSection] || Home;
    
    return (
        <div className="content-active">
            <ActiveComponent />
        </div>
    );
};

export default MainContent;
