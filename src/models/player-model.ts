export interface playerModel {
    id: Number;
    name: String;
    club: String;
    nationality: String;
    position: String;
    statistics: {
        overall: Number;
        pace: Number;
        shooting: Number;
        passing: Number;
        dribbling: Number;
        defending: Number;
        physical: Number;
    }
}
