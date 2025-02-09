// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// pages/api/members.js
import connectDB from '../../database/connect';
import Member from '../../database/models/member';

const handler = async (req, res) => {
	await connectDB();

	if (req.method === 'GET') {
		try {
    		const members = await Member.find();
			console.log(members);
    		return res.status(200).json(members); 
    	}catch (error) {
    		console.error('Error fetching members:', error);
    		return res.status(500).json({ message: 'Error fetching members', error });
    	}
  	}

  
	res.status(405).json({ message: 'Method Not Allowed' });
};

export default handler;

