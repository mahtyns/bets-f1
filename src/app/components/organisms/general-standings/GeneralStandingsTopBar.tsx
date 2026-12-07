import Title from "../../atoms/Title";
import { mainPageContent } from '../../../content/main'
import PrizeLabel from "../../molecules/general-standings/PrizeLabel";
import { Round } from "@/app/data/rounds";
import { CHAMPIONSHIP_YEAR } from "@/app/content/helper-values";

interface GeneralStandingsTopbar {
    mainClass: string,
    rounds: Round[]
}

const GeneralStandingsTopBar = (props: GeneralStandingsTopbar) => {
    const first = props.rounds[0];

    return (
        <div className={`${props.mainClass}__topbar`}>
            <div className={`${props.mainClass}__topbar--left`}>
                {first && (
                    <div className={`${props.mainClass}__info`}>
                        {`Round ${first.round + 1} / ${first.totalRounds} · ${CHAMPIONSHIP_YEAR}`}
                    </div>
                )}
                <Title title={mainPageContent.mainStandings.title} isH1={true} />
            </div>
            <div className={`${props.mainClass}__topbar--right`}>
                <PrizeLabel mainClass={props.mainClass} />
            </div>
        </div>
    )
}

export default GeneralStandingsTopBar