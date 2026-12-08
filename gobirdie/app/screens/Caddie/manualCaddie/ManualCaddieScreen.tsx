import React from 'react';
import { Button, Text } from 'react-native';
import { ConditionInput } from '@/app/components/manualCaddie/ConditionInput';
import { AimStep } from '@/app/components/manualCaddie/AimStep';
import { DetailsStep } from '@/app/components/manualCaddie/DetailsStep';
import { DistanceStep } from '@/app/components/manualCaddie/DistanceStep';
import { ManualCaddieShell } from '@/app/components/manualCaddie/ManualCaddieShell';
import { ResultStep } from '@/app/components/manualCaddie/ResultStep';
import { useManualCaddie } from './useManualCaddie';

export default function ManualCaddieScreen() {
  const manual = useManualCaddie();

  return (
    <ManualCaddieShell
      shotActive={manual.shotActive}
      cta={manual.cta}
      onBack={manual.handleBack}
      onExit={manual.confirmExit}
    >
      {manual.phase === 'round_distance' ? (
        <DistanceStep
          distance={manual.distance}
          onDistanceChange={manual.setDistance}
          onSubmit={manual.cta.onPress}
          valid={manual.distanceValid}
          distanceSuffix={manual.distanceSuffix}
        />
      ) : null}

      {manual.phase === 'round_inputs' ? (
        <>
          <DetailsStep
            shot={manual.shot}
            onBallLieChange={(value) => manual.handleSelect('ballLie', value)}
            onElevationChange={(value) => manual.handleSelect('elevation', value)}
            onPreferredMissChange={(value) => manual.handleSelect('preferredMiss', value)}
          />
          {manual.showConditions ? (
            <>
              <Text style={{ color: 'white' }}>
                {manual.hasLocalWeather ? 'Manual weather' : manual.weatherLoading ? 'Looking up local weather. You can enter conditions now.' : 'Local weather unavailable. Enter conditions for this shot.'}
              </Text>
              <ConditionInput label="Air temperature (°C)" value={manual.manualConditions.temperature}
                onChange={v => manual.updateConditions('temperature', v)} />
              <ConditionInput label="Wind speed (m/s; 0 for calm)" value={manual.manualConditions.windSpeed}
                onChange={v => manual.updateConditions('windSpeed', v)} />
              {Number(manual.manualConditions.windSpeed.replace(',', '.')) !== 0 && (
                <ConditionInput label="Wind from (0–360°, north = 0)" value={manual.manualConditions.windDirection}
                  onChange={v => manual.updateConditions('windDirection', v)} />
              )}
              <ConditionInput label="Relative humidity (%)" value={manual.manualConditions.humidity}
                onChange={v => manual.updateConditions('humidity', v)} />
              {!manual.weatherReady && <Text style={{ color: 'white' }}>Enter a temperature from −90 to 60 °C, wind from 0 to 100 m/s, and humidity from 0 to 100%.</Text>}
            </>
          ) : null}
          {manual.hasLocalWeather ? (
            <Button title={manual.showConditions ? 'Use local weather' : 'Enter weather manually'}
              onPress={() => manual.setUseManualWeather(!manual.showConditions)} />
          ) : (
            <Button title="Refresh local weather" disabled={manual.weatherLoading} onPress={manual.refreshWeather} />
          )}
        </>
      ) : null}

      {manual.phase === 'round_aim' ? (
        <>
          {manual.typedBearing === null ? (
            <AimStep
              heading={manual.displayHeading}
              locked={manual.confirmedHeading !== null}
              quality={manual.compassQuality}
              trueNorth={manual.compassTrueNorth}
              error={manual.compassError}
              devSimulatorAim={manual.devSimulatorAim}
              onRelease={manual.releaseHeading}
            />
          ) : (
            <ConditionInput label="Shot bearing (0–360°, north = 0)" value={manual.typedBearing}
              editable={manual.confirmedHeading === null} onChange={manual.setTypedBearing} />
          )}
          {manual.confirmedHeading === null ? (
            <Button title={manual.typedBearing === null ? 'Enter bearing manually' : 'Use compass'}
              onPress={() => manual.setTypedBearing(manual.typedBearing === null ? '' : null)} />
          ) : manual.typedBearing !== null ? (
            <Button title="Edit bearing" onPress={manual.releaseHeading} />
          ) : null}
        </>
      ) : null}

      {manual.phase === 'round_result' ? (
        <ResultStep result={manual.result} displayDistance={manual.displayDistance} distanceSuffix={manual.distanceSuffix} />
      ) : null}
    </ManualCaddieShell>
  );
}
