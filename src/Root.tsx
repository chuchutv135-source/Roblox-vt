import React from 'react';
import {Composition} from 'remotion';
import {AuraLawShort, AURA_LAW_DURATION} from './scenes/AuraLawShort';
import {PartyLawShort, PARTY_LAW_DURATION} from './scenes/PartyLawShort';
import {SmileLawShort, SMILE_LAW_DURATION} from './scenes/SmileLawShort';
import {OneDollarLawShort, ONE_DOLLAR_LAW_DURATION} from './scenes/OneDollarLawShort';
import {SuperpowerTownShort, SUPERPOWER_TOWN_DURATION} from './scenes/SuperpowerTownShort';
import {Superpower16Short, SUPERPOWER_16_DURATION} from './scenes/Superpower16Short';
import {EyePowerShort, EYE_POWER_DURATION} from './scenes/EyePowerShort';
import {TruthGrowShort, TRUTH_GROW_DURATION} from './scenes/TruthGrowShort';
import {MidnightRadioShort, MIDNIGHT_RADIO_DURATION} from './scenes/MidnightRadioShort';
import {RobloxShowcase} from './scenes/RobloxShowcase';
import {ShowcaseOutfitsWide, ShowcaseStillsPortrait} from './scenes/ShowcaseStills';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TruthGrowShort"
        component={TruthGrowShort}
        durationInFrames={TRUTH_GROW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EyePowerShort"
        component={EyePowerShort}
        durationInFrames={EYE_POWER_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Superpower16Short"
        component={Superpower16Short}
        durationInFrames={SUPERPOWER_16_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MidnightRadioShort"
        component={MidnightRadioShort}
        durationInFrames={MIDNIGHT_RADIO_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SuperpowerTownShort"
        component={SuperpowerTownShort}
        durationInFrames={SUPERPOWER_TOWN_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AuraLawShort"
        component={AuraLawShort}
        durationInFrames={AURA_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PartyLawShort"
        component={PartyLawShort}
        durationInFrames={PARTY_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneDollarLawShort"
        component={OneDollarLawShort}
        durationInFrames={ONE_DOLLAR_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SmileLawShort"
        component={SmileLawShort}
        durationInFrames={SMILE_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RobloxShowcase"
        component={RobloxShowcase}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShowcaseOutfitsWide"
        component={ShowcaseOutfitsWide}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShowcaseStillsPortrait"
        component={ShowcaseStillsPortrait}
        durationInFrames={4}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
