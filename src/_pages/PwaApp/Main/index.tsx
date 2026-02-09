"use client";

import DailyTasks from "./DailyTasks";
import { DAILY_TASKS_MOCK_DATA, SPECIAL_CHALLENGE } from "./mockData";
import Stack from "@mui/material/Stack";

import useExtractLotteries from "@/api/lottery/utils/useExtractLotteries";
import BigLotteryCountdown from "@/libs/components/common/BigLotteryCountdown";
import PwaAppPageLayout from "@/libs/components/layouts/PwaAppLayout";

export default function Main() {
	const { remainingTime } = useExtractLotteries();

	return (
		<PwaAppPageLayout
			sx={{
				mx: 0,
			}}
		>
			<Stack rowGap="32px" mx="16px">
				<BigLotteryCountdown
					giftPrice={120000000}
					onShowDetails={() => alert("show clicked")}
					remainingTime={remainingTime}
				/>
				<DailyTasks tasks={DAILY_TASKS_MOCK_DATA} />
				<DailyTasks
					tasks={SPECIAL_CHALLENGE}
					extraContent="72 ساعت تا اتمام"
					title="چالش ویژه 🔥"
				/>
			</Stack>
		</PwaAppPageLayout>
	);
}
