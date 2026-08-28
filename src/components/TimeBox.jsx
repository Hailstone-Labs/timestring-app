import React, { useEffect, useState } from 'react';

export default function LocalTimeDisplay({ isoString }) {
	const [localTime, setLocalTime] = useState('');

	useEffect(() => {
		const date = new Date(isoString);

		const formattedTime = date.toLocaleTimeString(undefined, {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			timeZoneName: 'short'
		});

		setLocalTime(formattedTime);
	}, [isoString]);

	if (!localTime) {
		return <span className="text-gray-400 animate-pulse"> Loading time...</span>
	}

	return (
		<div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-md shadow-sm">
		  <span className="text-sm font-semibold tracking-wide text-slate-700 text-slate-200 tabular-nums">
		    {localTime}
		</span>
		</div>
	);
}


