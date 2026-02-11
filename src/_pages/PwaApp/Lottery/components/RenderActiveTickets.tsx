import React, { Fragment } from "react";

import { useRouter } from "next/navigation";

import TicketComponent from "./Ticket";

import { LotteryContentWrapper } from "@/_pages/PwaApp/Lottery/styledComponents";
import type { LotteryTicketsApiResponse } from "@/api/lottery/types/getLotteryTickets";
import { MAIN_APP } from "@/constants/routes";
import { type BoxProps } from "@/libs/components/atoms/Box";
import Divider from "@/libs/components/atoms/Divider";
import { addParamsToUrl } from "@/libs/utils/urls";

interface Props {
	ballSx?: BoxProps["sx"];
	sx?: BoxProps["sx"];
	data?: LotteryTicketsApiResponse;
}

export default function RenderActiveTickets({
	ballSx,
	sx,
	data,
}: Readonly<Props>) {
	const { push } = useRouter();

	return (
		<LotteryContentWrapper sx={sx}>
			{data?.result?.map((ticket, index, array) => (
				<Fragment key={ticket.id}>
					<TicketComponent
						ticketNumber={index + 1}
						ballsNumber={ticket.numbers}
						ballSx={ballSx}
						onShowDetails={() => {
							push(
								addParamsToUrl(MAIN_APP.path, {
									id: ticket.id,
								}),
							);
						}}
					/>
					{index < array.length - 1 && (
						<Divider
							orientation="horizontal"
							flexItem
							sx={{ mx: 1 / 4, borderColor: "#e0e0e0" }}
						/>
					)}
				</Fragment>
			))}
		</LotteryContentWrapper>
	);
}
