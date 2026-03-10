angular.module('AndrewEhloOrg.TestE')
    .factory('AndrewEhloOrg.TestE.webApi', ['$resource', function ($resource) {
        return $resource('api/test-e');
    }]);
