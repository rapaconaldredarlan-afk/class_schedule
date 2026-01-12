function show(day){
    let show = "";
    var color = "";

    if (day === "Monday"){
        show = `
        <table>
            <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Room</th>
                <th>Time</th>
            </tr>
            <tr>
                <td>ITE 014</td>
                <td>Information Management</td>
                <td>Online</td>
                <td>08:30 AM - 09:30 AM</td>
            </tr>
            <tr>
                <td>IT 012</td>
                <td>Platform Technologies</td>
                <td>Online</td>
                <td>09:30 AM - 10:30 AM</td>
            </tr>
            <tr>
                <td>SOCSC 005</td>
                <td>Life and Works of Rizal</td>
                <td>Online</td>
                <td>10:30 AM - 11:30 AM</td>
            </tr>
            <tr>
                <td>GEC 003</td>
                <td>Contemporary World</td>
                <td>Online</td>
                <td>11:30 AM - 12:30 PM</td>
            </tr>
            <tr>
                <td>GEC 008</td>
                <td>Ethics</td>
                <td>Online</td>
                <td>12:30 PM - 01:30 PM</td>
            </tr>
            <tr>
                <td>ITE 503</td>
                <td>Current Trends in Computing</td>
                <td>Online</td>
                <td>01:30 PM - 02:30 PM</td>
            </tr>
        </table>`;
        color = "#476bff";
    }

    else if (day === "Tuesday") {
        show = `
        <table>
            <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Room</th>
                <th>Time</th>
            </tr>
            <tr>
                <td>ITE 012</td>
                <td>Platform Technologies</td>
                <td>Q-5313</td>
                <td>07:30 AM - 10:30 AM</td>
            </tr>
            <tr>
                <td>CHEM 001D</td>
                <td>Chemistry</td>
                <td>Q-3107</td>
                <td>10:30 AM - 01:30 PM</td>
            </tr>
            <tr>
                <td colspan="4">Vacant (01:30 PM - 02:30 PM)</td>
            </tr>
            <tr>
                <td>ITE 503</td>
                <td>Current Trends in Computing</td>
                <td>Q-9409</td>
                <td>01:30 PM - 02:30 PM</td>
            </tr>
        </table>`;
        color = "#ff157a";
    }

    else if (day === "Wednesday") {
        show = `
        <table>
        <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Room</th>
            <th>Time</th>
        </tr>
        <tr>
            <td>SOCSC 005</td>
            <td>Life and Works of Rizal</td>
            <td>Q-5411</td>
            <td>10:30 AM - 11:30 AM</td>
        </tr>
        <tr>
            <td>GEC 003</td>
            <td>Contemporary World</td>
            <td>Q-5411</td>
            <td>11:30 AM - 12:30 PM</td>
        </tr>
        <tr>
            <td>GEC 008</td>
            <td>Ethics</td>
            <td>Q-5411</td>
            <td>12:30 PM - 01:30 PM</td>
        </tr>
        <tr>
            <td>PE 004</td>
            <td>Physical Activities Toward Health and Fitness 4</td>
            <td>P.C. 1.5</td>
            <td>01:30 PM - 03:30 PM</td>
        </tr>
    </table>`;
    color = "orange";
    }

    else if (day === "Thursday") {
        show = `
        <table>
        <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Room</th>
            <th>Time</th>
        </tr>
        <tr>
            <td>ITE 014</td>
            <td>Information Management</td>
            <td>Q-5203</td>
            <td>07:30 AM - 10:30 AM</td>
        </tr>
        <tr>
            <td>ITE 014</td>
            <td>Information Management</td>
            <td>Q-5203</td>
            <td>10:30 AM - 11:30 AM</td>
        </tr>
        <tr>
            <td>CHEM 001D</td>
            <td>Chemistry</td>
            <td>Q-5409</td>
            <td>11:30 AM - 01:30 PM</td>
        </tr>
    </table>`;
    color = "yellow";
    }

    else if (day === "Friday") {
        show = `
        <table>
        <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Room</th>
            <th>Time</th>
        </tr>
        <tr>
            <td>SOCSC 005</td>
            <td>Life and Works of Rizal</td>
            <td>Q-5411</td>
            <td>10:30 AM - 11:30 AM</td>
        </tr>
        <tr>
            <td>GEC 003</td>
            <td>Contemporary World</td>
            <td>Q-5411</td>
            <td>11:30 AM - 12:30 PM</td>
        </tr>
        <tr>
            <td>GEC 008</td>
            <td>Ethics</td>
            <td>Q-5411</td>
            <td>12:30 PM - 01:30 PM</td>
        </tr>
        <tr>
            <td colspan="4">Vacant (01:30 PM - 02:30 PM)</td>
        </tr>
        <tr>
            <td>ITE 012</td>
            <td>Platform Technologies</td>
            <td>Q-5313</td>
            <td>02:30 PM - 03:30 PM</td>
        </tr>
    </table>`;
    color = "aqua";
    }

    document.getElementById("schedule").style.backgroundColor = color;
    document.getElementById("schedule").innerHTML = show;
}